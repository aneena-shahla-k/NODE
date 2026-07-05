const fs = require('fs');


const writableStream = fs.createWriteStream ( 'output.js');

writableStream.write('First line\n');
writableStream.write('Second line\n');
writableStream.write('Done writing!!');
console.log('File written using streams.');