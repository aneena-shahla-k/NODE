// Use promises or asyn/await: Promises or async/await provide cleaner alternatives to callback

const fs = require('fs').promises;

async function readFiles(){
    try{
        const data1 = await fs.readFile('file1.txt', 'utf8');
        const data2 = await fs.readFile('file2.txt', 'utf8');
        console.log(data1, data2);
    }catch (err){
        console.log(err);
    }
}

readFiles();