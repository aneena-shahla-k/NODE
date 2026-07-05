const http = require("http");

const server = http.createServer((req, res) =>{

    if(req.url==="/"){
            res.writeHead(200, {"Content-Type" : "text/plain"});
            res.end('Hiiii, Annnn')
        }
    });

    server.on('request', (req) =>{
        console.log(`Recieved request for: ${req.url}`);
    });

    server.listen(3000, () =>{
        console.log('Server Running at http://localhost:3000/');
    });