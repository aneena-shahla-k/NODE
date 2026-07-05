// exports (and module.exports)
// IN Node.js modules, exports is used to export values so that they can be accessed in other files.
// module.exports is the actual object that is returned when a module is required.

const myModule = require('./myModule');
myModule.greet();