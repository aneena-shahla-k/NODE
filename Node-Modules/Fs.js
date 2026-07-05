const fs = require('fs');

//Write to a file
fs.writeFileSync('Example.txt', 'HELLO, Node.js!!!');

//Read from the file
const data = fs.readFileSync('Example.txt', 'utf-8');
console.log(data); 