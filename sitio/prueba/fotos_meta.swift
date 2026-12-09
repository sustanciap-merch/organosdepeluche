// Vuelve cuadradas (1:1, JPG) las fotos de la tienda para el catálogo de Meta, sin IA.
// Paula eligió «A · Tal cual» (2026-12-08): recorte cuadrado del centro de la foto, como lo haría Meta.
// La otra opción («relleno»: foto completa con los lados desenfocados) queda por si se quiere comparar.
// Uso, desde la carpeta sitio, después de `node prueba/catalogo_meta.js`:
//   swift prueba/fotos_meta.swift prueba/catalogo-fotos.tsv fotos/meta            (recorte, la que se publica)
//   swift prueba/fotos_meta.swift prueba/catalogo-fotos.tsv <carpeta> relleno     (solo para comparar)
import AppKit
import CoreImage

let args = CommandLine.arguments
let lista = try! String(contentsOfFile: args[1], encoding: .utf8)
let salida = args[2]
let recorte = !(args.count > 3 && args[3] == "relleno")
try? FileManager.default.createDirectory(atPath: salida, withIntermediateDirectories: true)
let ctx = CIContext()

for linea in lista.split(separator: "\n") {
  let partes = linea.split(separator: "\t").map(String.init)
  guard partes.count == 2, let foto = CIImage(contentsOf: URL(fileURLWithPath: partes[1])) else { print("no pude leer", linea); exit(1) }
  let e = foto.extent
  let lado = max(e.width, e.height), corto = min(e.width, e.height)
  var img: CIImage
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
