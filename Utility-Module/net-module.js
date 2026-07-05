//The Net module in Node.js provides an asynchronous network API for creating. servers and clients.It is useful for building TCP/IP and IPC
//(Inter-Process Communication) servers and clients

//Create TCP servers and listen for connection.
//Create TCP clients to connect to servers
//Handle network sockets for data transfer.
//Event-driven API to manage connection , data and errors.

//Basic TCP server
const net = require('net');

//Create a server
const server = net.createServer((socket) => {
    console.log("Client connected.");

    //Handle incoming data from the client
    socket.on('data', (data) => {
        console.log('Recieved from client:', data.toString());
        socket.write('Hello from server!!');
    });

    //Handle client disconnection
    socket.on('end', () => {
        console.log("Client disconnected.");
    });
});

//Start the server
server.listen(3000,() => {
    console.log('Server listening on port 3000.')
});

//Basic TCP Client
// const net = require('net');

//Create a client and connect to the server
const client = net.createConnection({port: 3000}, () => {
    console.log("Connected to the server");
    client.write("Hello from client");
});

//Handle data from the server
client.on('data', (data) => {
    console.log('Recieved from server:', data.toString());
    client.end(); //Close the connection
});

//handle connection closure
client.on('end', () => {
    console.log("Disconnected from server");
});