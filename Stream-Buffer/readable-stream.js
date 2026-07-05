const fs = require('fs');

//Create a readable stream
const readable = fs.createReadStream('./example.txt', {encoding: 'utf8'});

readable.on('data', (chunk) => {
    console.log('Recieved chunk:', chunk);
});
readable.on('end', () => {
    console.log('Finished reading');
});


