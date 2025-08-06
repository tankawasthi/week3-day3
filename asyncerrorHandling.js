const fs = require('fs');
const fsPromise = require('fs').promises;

// using traditional callback method
console.log('\n--- Handling errors with Callbacks ---');
fs.readFile('nonExistentFile.txt', 'utf8', (err, data) => {
    if (err) {
        // The error is successfully caught here
        console.error('Error caught in Callback method:', err.code);
        return; // Important: return to prevent further execution in case of error
    }
    console.log("This line will not execute because the file doesn't exist.");
});


// using promise method
console.log('\n--- Handling errors with Promises ---');
fsPromise.readFile('nonExistentFile.txt', 'utf8')
    .then(data => {
        console.log("This line will not execute because the file doesn't exist.");
    })
    .catch(err => {
        // The rejected promise's error is caught here
        console.error('Error caught in Promise method:', err.code);
    });


// using async/await method
console.log('\n--- Handling errors with Async/Await ---');
async function readfile() {
    try {
        const data = await fsPromise.readFile('nonExistentFile.txt', 'utf8');
        console.log("This line will not execute because the file doesn't exist.");
    } catch (err) {
        // The error is caught here in the try...catch block
        console.error('Error caught in Async/Await method:', err.code);
    }
}
readfile();