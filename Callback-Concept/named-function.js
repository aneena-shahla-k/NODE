//Use Named Functions: Break callback into seperate named functions
const fs = require('fs');


function readFile1(){
    fs.readFile('file1.txt', 'utf8', (err, data) => {
        if (err) return console.error(err);
        console.log(data);
        readFile2();
    });
}


function readFile2(){
    fs.readFile('file2.txt', 'utf8', (err, data) => {
        if (err) return console.error(err);
        console.log(data);
    });
}

readFile1();