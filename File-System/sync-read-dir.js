const fs = require('fs');

try{
    const files = fs.readdirSync('newDir');
    console.log("Directory contents:", files);
} catch (err){
    console.error("Error reading directory", err)
}