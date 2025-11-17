"use strict";
const apiData = ["25", "true", "false", "NaN", " ", "100px", "3.14", null, undefined];
let validNumbers = [];
let invalidNumbers = [];

for (let v of apiData) {
    let num = Number(v);
    let bool = Boolean(v);
    let str = String(v);

    console.log("Value:", v);
    console.log("Number:", num);
    console.log("Boolean:", bool);
    console.log("String:", str);

    if (isNaN(num)) {
        invalidNumbers.push(v);
    } else {
        validNumbers.push(num);
    }
}

console.log("Valid Numbers:", validNumbers);
console.log("Invalid Numbers:", invalidNumbers);
