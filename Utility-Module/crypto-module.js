// The crypto module provides cryptographic functionality , such as hashing and encryption

const crypto= require ('crypto');
const hash= crypto.createHash('sha256').update('Hello').digest('hex');
console.log(hash); 