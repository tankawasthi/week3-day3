const fs = require('fs');

// using traditional callback pattern
console.log("using callback based file write");

const contentToWrite = "Hellow we are talking about the blocked and nonblocked or synchronous and asynchronous file operation in previous class";
fs.writeFile('newfile.txt', contentToWrite, (error) => {
    if (error) {
        console.log("error in writing file", error);
        return;
    }
    console.log("file written successfully. Content length:", contentToWrite.length);
});
console.log('----------------------------------------------------------');

// using promise based file write
console.log("using promise based file write");
const fsPromise = require('fs').promises;
const anotherContenttowrite = "this will overwite into the content of exixting file";
fsPromise.writeFile('newfile.txt', anotherContenttowrite)
    .then(() => { 
        console.log("file written successfully. Content length:", anotherContenttowrite.length);
    })
    .catch((error) => {
        console.log("error in writing file", error);
    });
console.log('----------------------------------------------------------');

// using async await file write
console.log("using async await file write");
const fsAsync = require('fs').promises;
const anotherContenttowriteAgain = "this will overwite into the content of exixting files";
async function writeFileAsync() {
    try {
       
        await fsAsync.writeFile('newfile.txt', anotherContenttowriteAgain);
        console.log("file written successfully. Content length:", anotherContenttowriteAgain.length);
    } catch (error) {
        console.log("error in writing file", error);
    }
}
writeFileAsync();

// using browser's console
