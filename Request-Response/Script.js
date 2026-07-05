// Set content type
const http = require("http");

const server = http.createServer((req, res) => {
      
    res.writeHead(200,{'Content-Type' : "application/json"})

    // res.writeHead(200,{'Content-Type':"text/html"});
    res.end("<h1> HELLO world </h1>");
});

const PORT = process.env.PORT || 3001;
server.listen(PORT,() => console.log(`server running on ${PORT}`))