const {Duplex} = require('stream');

const duplexStream = new Duplex({
    write(chunk, encoding, callback){
        console.log('Writing:' , chunk.toString());
        callback();
    },
    read(size){
        this.push('Data from duplex stream');
        this.push(null); //No more data
    },
});

duplexStream.write('Hello');
duplexStream.on('data', (chunk) => console.log(chunk.toString()));