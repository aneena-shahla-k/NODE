//globalthis is a universal to the global object. It works in all environmants, whether node.js, browser, or web workers.

console.log(globalThis === global);  //true in Node.js