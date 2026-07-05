//The process provides information about the current Node.js processa md environment.


//Common properties and methods:


//An array containing the command-line arguments passed to the Node.js script.
console.log(process.argv);  //Eg: node app.js arg1 arg2

//Contains environment variables.
console.log(process.env.NODE_ENV); //Eg: development or production

//Ends the process with a specified exit code
process.exit(1);  //Exits the status code 1 (error)

//Returns the memory usage of the Node.js process
console.log(process.memoryUsage());

//Attaches an exit event listener to clean up resources before the application exits.
process.on('exit', () => {
    console.log('The process is about to exit.');
});