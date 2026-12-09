// Vuelve cuadradas (1:1, JPG) las fotos de la tienda para el catálogo de Meta, sin IA.
// Modo «vertical» (por defecto): 4:5, el tamaño del feed de Instagram; las pijamas ya son 4:5 y quedan enteras,
// los órganos y la pañoleta quedan enteros y se ensanchan con sus lados desenfocados. (El cuadrado «recorte» salía con franjas negras en Instagram.)
// Otros modos para comparar: «recorte» (cuadrado del centro) y «relleno» (cuadrado con lados desenfocados).
// Uso, desde la carpeta sitio, después de `node prueba/catalogo_meta.js`:
//   swift prueba/fotos_meta.swift prueba/catalogo-fotos.tsv fotos/meta            (vertical 4:5, la que se publica)
//   swift prueba/fotos_meta.swift prueba/catalogo-fotos.tsv <carpeta> recorte|relleno  (solo para comparar)
import AppKit
import CoreImage

let args = CommandLine.arguments
let lista = try! String(contentsOfFile: args[1], encoding: .utf8)
let salida = args[2]
let modo = args.count > 3 ? args[3] : "vertical"
let recorte = modo == "recorte"
try? FileManager.default.createDirectory(atPath: salida, withIntermediateDirectories: true)
let ctx = CIContext()

for linea in lista.split(separator: "\n") {
  let partes = linea.split(separator: "\t").map(String.init)
  guard partes.count == 2, let foto = CIImage(contentsOf: URL(fileURLWithPath: partes[1])) else { print("no pude leer", linea); exit(1) }
  let e = foto.extent
  let lado = max(e.width, e.height), corto = min(e.width, e.height)
  var img: CIImage
  if modo == "vertical" {
    // 4:5 (vertical, el tamaño del feed de Instagram): recorte del centro solo de lo que sobre
    // Si la foto es más alta que 4:5 (órganos, pañoleta) NO se corta: se ensancha con los lados de la misma foto
    // desenfocados (el fondo es liso, no se nota). Si es más ancha, se recorta lo que sobra a los lados.
    let w = e.width, h = e.height
    if h / w > 1.25 {
      let W = (h * 0.8).rounded(.down), s = W / w
      let fondo = foto.clampedToExtent().transformed(by: CGAffineTransform(scaleX: s, y: s)).applyingGaussianBlur(sigma: W / 40)
        .transformed(by: CGAffineTransform(translationX: -(e.midX * s - W / 2), y: -(e.midY * s - h / 2)))
      let frente = foto.transformed(by: CGAffineTransform(translationX: (W - w) / 2 - e.minX, y: -e.minY))
      img = frente.composited(over: fondo).cropped(to: CGRect(x: 0, y: 0, width: W, height: h))
    } else {
      let nw = (h * 0.8).rounded(.down)
      let r = CGRect(x: e.midX - nw / 2, y: e.minY, width: nw, height: h)
      img = foto.cropped(to: r).transformed(by: CGAffineTransform(translationX: -r.minX, y: -r.minY))
    }
    try! ctx.writeJPEGRepresentation(of: img, to: URL(fileURLWithPath: "\(salida)/\(partes[0])-v.jpg"), colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!,
                                     options: [kCGImageDestinationLossyCompressionQuality as CIImageRepresentationOption: 0.88])
    continue
  }
  if recorte {
    img = foto.cropped(to: CGRect(x: e.midX - corto / 2, y: e.midY - corto / 2, width: corto, height: corto))
      .transformed(by: CGAffineTransform(translationX: -(e.midX - corto / 2), y: -(e.midY - corto / 2)))
  } else {
    let s = lado / corto
    let fondo = foto.clampedToExtent()
      .transformed(by: CGAffineTransform(scaleX: s, y: s))
      .applyingGaussianBlur(sigma: lado / 30)
      .applyingFilter("CIColorControls", parameters: ["inputBrightness": -0.04, "inputSaturation": 0.9])
    let fe = CGRect(x: e.minX * s, y: e.minY * s, width: e.width * s, height: e.height * s)
    let fondoCentrado = fondo.transformed(by: CGAffineTransform(translationX: lado / 2 - fe.midX, y: lado / 2 - fe.midY))
    let frente = foto.transformed(by: CGAffineTransform(translationX: (lado - e.width) / 2 - e.minX, y: (lado - e.height) / 2 - e.minY))
    img = frente.composited(over: fondoCentrado).cropped(to: CGRect(x: 0, y: 0, width: lado, height: lado))
  }
  let rgb = CGColorSpace(name: CGColorSpace.sRGB)!
  try! ctx.writeJPEGRepresentation(of: img, to: URL(fileURLWithPath: "\(salida)/\(partes[0]).jpg"), colorSpace: rgb,
                                   options: [kCGImageDestinationLossyCompressionQuality as CIImageRepresentationOption: 0.88])
}
print("listo:", salida)
