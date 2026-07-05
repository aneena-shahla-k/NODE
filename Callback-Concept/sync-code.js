const fs = require('fs');

//Synchronous file read
const data = fs.readFileSync('example.txt', 'utf8');
console.log(data);

console.log('This line will run after file reading');