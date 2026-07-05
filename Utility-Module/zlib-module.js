//The zlib module provides compression and decompression utilities

const zlib = require('zlib');
const fs = require('fs');

const gzip = zlib.createGzip();
const input = fs.createReadStream('file.txt')
const output = fs.createWriteStream('file.txt.gz')

input.pipe(gzip).pipe(output);