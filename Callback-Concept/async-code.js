const fs = require('fs');

//Asynchronous  file read with a callback
fs.readFile('example.txt', 'utf8', (err, data) => {
    if(err){
        console.error(err);
        return;
    }
    console.log(data);
});

console.log('This line while the file is being read.')