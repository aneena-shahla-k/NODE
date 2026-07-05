//The readline module allows for reading data from readable stream (like process.stdin).

const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

r1.question('What is your name?', (answer) => {
    console.log(`Hello, ${answer}!`);
    r1.close();
});