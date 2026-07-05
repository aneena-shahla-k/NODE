const fs = require('fs');

fs.rmdir('newDir', (err) => {
   if(err){
        console.error('Error removing directory', err);
        return;
    }
    console.log('Directory removed successfully!!');
});