const fs = require('fs');

fs.writeFile('example.txt', 'Hello, World !!', (err) => {
   if(err){
        console.error('Error writing file:', err);
        return;
    }
    console.log('File written successfully!!');
});