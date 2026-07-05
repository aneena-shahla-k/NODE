const EventEmitter = require('events');
const eventEmitter = new EventEmitter();

eventEmitter.on('uploadStart', (filename) => {
    console.log(`Starting upload for ${filename}`);
});
eventEmitter.on('uploadProgress', (progress) => {
    console.log(`Upload Progress ${progress}%`);
});
eventEmitter.on('uploadComplete', () => {
    console.log(`Upload completed successfully`);
});

eventEmitter.emit('uploadStart', 'file1.txt');
eventEmitter.emit('uploadProgress', 50);
eventEmitter.emit('uploadProgress', 100);
eventEmitter.emit('uploadComplete');

