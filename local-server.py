import http.server
import socketserver
import os
import sys

PORT = 4000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class PortfolioHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        super().end_headers()

    def guess_type(self, path):
        ext = os.path.splitext(path)[1].lower()
        types = {
            ".html": "text/html; charset=utf-8",
            ".css":  "text/css; charset=utf-8",
            ".js":   "application/javascript; charset=utf-8",
            ".png":  "image/png",
            ".jpg":  "image/jpeg",
            ".svg":  "image/svg+xml",
        }
        return types.get(ext, "application/octet-stream")

    def log_message(self, format, *args):
        print(f"  {args[0]} {args[1]}")

os.chdir(DIRECTORY)
print(f"\n  Portfolio running at  http://localhost:{PORT}")
print(f"  Serving from: {DIRECTORY}")
print(f"  Press Ctrl+C to stop\n")

with socketserver.TCPServer(("", PORT), PortfolioHandler) as httpd:
    httpd.allow_reuse_address = True
    httpd.serve_forever()
