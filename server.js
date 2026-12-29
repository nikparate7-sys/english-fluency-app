// Simple static file server - mobile par same WiFi se app kholne ke liye
// Chalane ke liye: node server.js  (ya start-mobile-server.bat double-click karo)
const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const PORT = process.env.PORT || 8000;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8"
};

const server = http.createServer((req, res) => {
  try {
    let urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (urlPath === "/") urlPath = "/index.html";
    const filePath = path.join(ROOT, urlPath);
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Forbidden");
      return;
    }
    fs.stat(filePath, (err, stat) => {
      if (err || !stat.isFile()) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Page nahi mili. index.html kholo.");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).pipe(res);
    });
  } catch (e) {
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Server error: " + e.message);
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("");
  console.log("==================================================");
  console.log("  English Fluently Seekho app chal gaya hai!");
  console.log("==================================================");
  console.log("  Computer par kholo : http://localhost:" + PORT);
  const nets = os.networkInterfaces();
  Object.values(nets).flat().forEach((net) => {
    if (net && net.family === "IPv4" && !net.internal) {
      console.log("  Mobile par kholo   : http://" + net.address + ":" + PORT);
    }
  });
  console.log("");
  console.log("  Phone aur computer EK HI WiFi par hone chahiye.");
  console.log("  Ye window band mat karo jab tak use karna hai.");
  console.log("  Band karne ke liye: Ctrl + C dabao.");
  console.log("==================================================");
  console.log("");
});
