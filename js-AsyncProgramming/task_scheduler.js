console.log("Start");
setTimeout(() => console.log("macrotask: setTimeout"), 0);
Promise.resolve().then(() => console.log("microtask: Promise.then"));
console.log("Synchronous log");
console.log("End");
