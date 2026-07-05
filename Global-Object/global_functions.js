//setTimeOut() and setInterval()
//Both of these are global functions used for scheduling tasks.
//setTimeOut(callback, delay): Executes the callback after a specified delay.
//setInterval(callback, interval): Executes the callback repeatedly after a specified interval.

setTimeout(() =>{
    console.log('Executed after 2 seconds');
}, 2000);

setInterval(() =>{
    console.log('Executed after 3 seconds');
}, 3000);


//These functions are used to cancel the respective setTimeOut and setInterval calls.
const timeoutID = setTimeout(()=>{
    console.log("This will not be executed");
}, 5000);

clearTimeout(timeoutID);  //cancels the timeout
