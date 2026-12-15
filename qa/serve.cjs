const fs = require("fs");
module.exports = require("http")
  .createServer((req, res) => {
    let url = new URL(req.url, "http://localhost").pathname;
    if (url.endsWith("/")) url += "index.html";
    if (url.includes("..") || !fs.existsSync("." + url)) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.setHeader(
      "content-type",
      {
        html: "text/html",
        css: "text/css",
        js: "application/javascript",
        avif: "image/avif",
        webp: "image/webp",
        svg: "image/svg+xml",
        woff2: "font/woff2",
      }[url.split(".").pop()] || "text/plain",
    );
    res.end(fs.readFileSync("." + url));
  })
  .listen(8263, "127.0.0.1");
