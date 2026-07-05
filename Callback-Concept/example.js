const fs = require ('fs');

//Callback function 
function readFileCallback(err, data){
    if(err){
        console.error('Error reading file:', err);
    }else{
        console.log('File Content:', data);
    }
}


//Asynchronous file read
fs.readFile('example.txt', 'utf8', readFileCallback);