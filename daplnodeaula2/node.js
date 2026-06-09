const http = require (`http`);
const fs = requise (`fs`);

const server = http.createServer((req, res) => (
    fs.readfile(`index.html`, (err, data) => {
        if (err) {
            res.statusCode = 500;
            res.setHeader(`Content-Type`, `text/plain`);
            res.end (`Erro ao ler o arquivo index.html`);
        } else {
            res.statusCode = 200;
            res.setHeader (`Content-Type`, `text/html`);
            res.end (data);
        }
    })
))
const port = 3000;
server.listen (port () (
    console.log(`rodando em http://localhost:${port}`)
))