const fs = require('fs');

fs.stat('example.txt', (err , stats) => {
        console.log( err ? 'Error getting stats:': 'File stats');
});