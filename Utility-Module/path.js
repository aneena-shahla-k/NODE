//The path module proviudes utilities for working with file and directory paths.

// path.join(): Joins multiple segments into a single normalized path.

const path = require('path');
console.log(path.join('/users', 'john', 'documents'));

// path.resolve(): Resolves a sequence of paths into an absolute path
 console.log(path.join('/users', 'john', 'documents'));

//path.basement(): Returns the last portion of a path
console.log(path.basename('/users/john/file.txt'));

//path.extname(): Returns the extension of a file
console.log(path.extname('file.txt'));

//path.dirname(): Returns the directory name of a path
console.log(path.dirname('/users/john/file.txt'));