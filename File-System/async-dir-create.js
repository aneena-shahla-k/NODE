const fs = require('fs');

fs.mkdir('newDir', { recursive: true}, (err) => {
   if(err){
        console.error('Error creating directory', err);
        return;
    }
    console.log('Directory created successfully!!');
});