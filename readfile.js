const fs =require('fs');
// using traditional call back pattern

console.log("1. starting callback-based file read..");
fs.readFile('sample.txt','utf8',(err,data)=>{
    if(err){
        console.log("Error reading file",err);
        return;
    }else{
        console.log("File read successfully",data.length);
    }
    console.log('-----------------------------------------------------')
});
console.log('1. Callback-based read initiated. This line runs before the file is read.');

// using the promise pattern 
console.log("2. starting promise-based file read..");
const fsPromise = require('fs').promises;
fsPromise.readFile('sample.txt','utf8')
.then(data => {
    console.log("File read successfully",data.length);
})
.catch(err => {
    console.log("Error reading file",err);
});
 console.log('-----------------------------------------------------')

// using mordern Async/await pattern
console.log("3. starting async/await file read..");
async function readFileAsync(){
    try{
        const data = await fsPromise.readFile('sample.txt','utf8');
        console.log("File read successfully",data.length);
    }catch(err){
        console.log("Error reading file",err);
    }
}
readFileAsync();
