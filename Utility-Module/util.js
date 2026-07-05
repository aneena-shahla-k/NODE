//Util Module : Provides utilities for debugging and other functionalities.

const util = require('util');

const formattedString = util.format('%s is %d years old.' , 'Alice', 25 );
console.log(formattedString);

//util.promisify() : Converts callback-based functions into promise-based ones.
const fs = require('fs');

const readFile = util.promisify(fs.readFile);

readFile('example.txt', 'utf8')
    .then(data => console.log(data))
    .catch(err => console.error(err));

//util.callbackify(): Converts a promise-based function into a callback-style function.
async function asyncFuntion() {
    return 'Hello World!!!!';
}

const callbackFunction = util.callbackify(asyncFuntion);
callbackFunction ((err, result) => {
    if(err) throw err;
    console.log(result);
})


//util.type() : Provides utilities to detect specific object types.
console.log(util.types.isDate(new Date())); //true
console.log(util.types.isDate({})); //false