// Локальный запуск без внешних зависимостей.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const types = {".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",
    ".svg":"image/svg+xml",".webp":"image/webp",".woff2":"font/woff2",".txt":"text/plain"};
const files = ["index.html","form.html","profile.html","style.css","app.js",
    ...fs.readdirSync(path.join(__dirname,"assets")).map(item=>"assets/"+item)];
const server = http.createServer((request, response) => {
    const file = request.url.split("?")[0].slice(1) || "index.html";
    if (!files.includes(file)) return response.writeHead(404).end();
    fs.readFile(path.join(__dirname,file), (err, data) => {
        if (err) return response.writeHead(404).end();
        response.writeHead(200, {"Content-Type":types[path.extname(file)]});
        response.end(data);
    });
});
server.listen(8017,"127.0.0.1", () => {
    const address = "http://127.0.0.1:8017/";
    console.log(address, "  Ctrl+C — остановить сервер");
    if (process.platform === "win32") require("node:child_process").execFile("explorer.exe",[address]);
});
