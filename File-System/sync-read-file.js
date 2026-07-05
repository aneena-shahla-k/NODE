const fs = require('fs');

try{
    const files = fs.readFileSync('example.txt', 'utf8');
    console.log("File contents:", files);
} catch (err){
    console.error("Error reading File", err)
}