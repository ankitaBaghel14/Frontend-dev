let marks = [88, 92, 79, 85, 90];

let fail = marks.some(m => m < 35);
let total = marks.reduce((a, b) => a + b, 0);
let percentage = total / marks.length;

if (fail) {
    console.log("Detained");
} else if (percentage >= 85) {
    console.log("Promoted with Distinction");
} else if (percentage >= 50) {
    console.log("Promoted");
} else {
    console.log("Detained");
}
