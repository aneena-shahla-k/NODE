const fs = require('fs');

const readableStream = fs.createReadStream ( 'example.txt' , { encoding: 'utf8'});

readableStream.on('data', (chunk) => {
    console.log("Chunk recieved:", chunk);
});
readableStream.on('end', () => {
    console.log("Finished reading file.");
});

