//The event module allows you to create, listen to and manage custom events.

const EventEmitter = require('events');

const emitter = new  EventEmitter();

emitter.on('event', () => {
    console.log("An event occured!!");
});

emitter.emit('event'); 