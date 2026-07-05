function greet(name, callback){
    console.log(`Hello, ${name}!`);
    callback();
}

greet('Alice ',() => {
    console.log('This is the callback function.');
});