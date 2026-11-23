const fs = require("fs");

fs.readFile(__filename, () => {
    console.log("this is readFile 1");
    setImmediate(() => console.log("this is inner setImmediate inside readFile"));
    process.nextTick(() => console.log("this is inner process.nextTick inside readFile"));
    Promise.resolve().then(() => console.log("this is inner Promise.resolve inside readFile"));
});

process.nextTick(() => console.log("this is process.nextTick 1"));
Promise.resolve().then(() => console.log("this is Promise.resolve 1"));
setTimeout(() => console.log("this is setTimeout 1"), 0);
setImmediate(() => console.log("this is setImmediate 1"));
for (let i = 0; i < 200000000; i++) { }

setImmediate(() => console.log("This is setImmediate 1"));
setImmediate(() => {
    console.log("This is setImmediate 2");
    process.nextTick(() => console.log("this is process.nextTick 1"));
    Promise.resolve().then(() => console.log("this is Promise.resolve 1"));
});
setImmediate(() => console.log("This is setImmediate 3"));

setTimeout(() => console.log("This is setTimeout 1"), 0);
setImmediate(() => console.log("This is setImmediate 1"));
for (let i = 0; i < 2000000000; i++) { }