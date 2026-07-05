const fs = require('fs');

//Create a writable stream
const writable = fs.createWriteStream('./output.txt');

writable.write('Hello, Wolrd!\n')
writable.write('Stream example.\n')
writable.end('Goodbyee!\n')

console.log('Data written to file')