const EventEmitter = require('events');

const eventEmitter = new EventEmitter();
// Register an event listener

eventEmitter.on('greet', () => {
    console.log('   hello worlllddd !!! ');
});
//Emit the event

eventEmitter.emit('greet');