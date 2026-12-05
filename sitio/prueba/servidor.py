# Servidor de vista previa sin memoria del navegador: siempre muestra lo último.
# Uso, desde la carpeta sitio:  python3 prueba/servidor.py
import http.server, functools, os
class SinCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control','no-store, must-revalidate')
        super().end_headers()
raiz=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
http.server.ThreadingHTTPServer(('',4174),functools.partial(SinCache,directory=raiz)).serve_forever()
