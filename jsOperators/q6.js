let count = 0;

function increment() {
    count++;
    console.log(count);
}

function decrement() {
    count--;
    console.log(count);
}

function simulate() {
    function logUpdate() {
        console.log("Updated Count:", count);
    }
    increment();
    logUpdate();
    decrement();
    logUpdate();
}

simulate();
