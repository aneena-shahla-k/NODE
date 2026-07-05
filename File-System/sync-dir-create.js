const fs = require('fs');

try{
    fs.mkdirSync('newDir', { recursive: true });
    console.log('Directory created successfully!!');
}catch (err){
    console.error ('Error creating directory.', err);
}