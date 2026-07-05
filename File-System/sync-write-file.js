const fs = require('fs');
try{
    fs.writeFileSync('example2.txt', 'Hello, Synchrounous world!!');
            console.log('File written successfully!!');
    }catch (err){
            console.error('Error writing file:', err);
}