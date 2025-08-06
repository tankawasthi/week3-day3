// simple function that accept a callback
function simpleFunction(callback) {
    console.log('1. asynchronouae operation startes....');
    console.log('Before callback');
    setTimeout(()=>{
        console.log('2.asynchronous operation finished')
        callback();
    },2000);
}

// the actual callback function
const callbackFunction=()=>{
    console.log('3. callback function executed');
}
simpleFunction(callbackFunction);
console.log('4.The rest of the script executes later');