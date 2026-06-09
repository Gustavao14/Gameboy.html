const http = require (`http`);
const server = http.createServer ((req,res) => {

    res.statusCode = 200
    res.setHeader (`Content-Type`, `text/plain`);
    res.end (`olá, boas vindas ao meu app! \n`);
});
 const port = 4000;
 server.listen (port, () => {
    console.log(`servidor rodando em http://localhost:${port}`)
 } )