"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const host = "127.0.0.1";
const port = Number(process.env.PORT) || 8080;

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon"
};

function sendText(response, statusCode, message) {
  response.writeHead(statusCode, { "Content-Type": "text/plain; charset=utf-8" });
  response.end(message);
}

const server = http.createServer((request, response) => {
  const rawUrl = request.url || "/";
  let decodedPath;

  try {
    decodedPath = decodeURIComponent(rawUrl.split("?")[0]);
  } catch (error) {
    sendText(response, 400, "Bad request");
    return;
  }

  if (decodedPath.includes("\0")) {
    sendText(response, 400, "Bad request");
    return;
  }

  const requestPath = decodedPath === "" ? "/" : decodedPath;
  const relativePath = requestPath === "/" ? "index.html" : requestPath.replace(/^\/+/, "");
  const filePath = path.resolve(root, relativePath);

  if (!filePath.startsWith(root + path.sep)) {
    sendText(response, 403, "Forbidden");
    return;
  }

  try {
    fs.readFile(filePath, (error, data) => {
      if (error) {
        sendText(response, 404, "Not found");
        return;
      }

      const extension = path.extname(filePath).toLowerCase();
      response.writeHead(200, {
        "Content-Type": contentTypes[extension] || "application/octet-stream",
        "Cache-Control": "no-store"
      });
      response.end(data);
    });
  } catch (error) {
    sendText(response, 400, "Bad request");
  }
});

server.listen(port, host, () => {
  console.log(`Mitternachts-Batterie läuft auf http://${host}:${port}`);
});
