const fs = require('fs');

const readable = fs.createReadStream('./example.txt');
const writable = fs.createWriteStream('./output.txt');

//Pipe data from readable to writable
readable.pipe(writable);

console.log("Data has been piped")