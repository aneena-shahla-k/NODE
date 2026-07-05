const http=require("node:http");
const server = http.createServer((request,response)=>{
    response.writeHead(200);
    response.end("Hello world!!!");
});
server.listen(3000,() => {
    console.log("Server running on port 3000");
});