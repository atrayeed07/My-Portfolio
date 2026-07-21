const http = require("http");
const fs   = require("fs");
const path = require("path");

const PORT = process.env.PORT || 4000;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css" : "text/css; charset=utf-8",
  ".js"  : "application/javascript; charset=utf-8",
  ".png" : "image/png",
  ".jpg" : "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg" : "image/svg+xml",
  ".ico" : "image/x-icon",
  ".woff2":"font/woff2",
};

http.createServer((req, res) => {
  let url = req.url === "/" ? "/index.html" : req.url;
  url = url.split("?")[0];
  const file = path.join(ROOT, url);

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404); res.end("Not found: " + url); return;
    }
    const ext  = path.extname(file).toLowerCase();
    const type = MIME[ext] || "application/octet-stream";
    res.writeHead(200, {
      "Content-Type": type,
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-cache"
    });
    res.end(data);
    console.log("200  " + url);
  });
}).listen(PORT, () => {
  console.log("\n  Portfolio server running at http://localhost:" + PORT);
  console.log("  Serving: " + ROOT + "\n");
});
