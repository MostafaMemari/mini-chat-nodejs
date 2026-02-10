require("dotenv").config();
const http = require("http");
const { join } = require("path");
const serveStatic = require("serve-static");
const { WebSocketServer } = require("ws");

const PORT = Number.parseInt(process.env.PORT) || 80;

const server = http.createServer((req, res) => {
  const publicRoot = join(__dirname, "public");
  serveStatic(publicRoot, { index: "index.html" })(req, res, (err) => {
    if (err) {
      res.writeHead(302, { Location: "/" });
      res.end();
    }
  });
});

const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  ws.on("message", (data) => {
    const messageString = data.toString("utf8");
    wss.clients.forEach((client) => {
      if (client.readyState === 1) {
        client.send(messageString);
      }
    });
  });

  ws.on("error", (error) => console.log("Error:", error));
});

server.listen(PORT, () => console.log(`Server started on http://localhost:${PORT}`));
