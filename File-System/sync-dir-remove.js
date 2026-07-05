const fs = require('fs');

try{
    fs.rmdirSync('newDir');
    console.log("Directory removed successfully!!");
}catch (err){
    console.error("Error removing directory" , err);
}