let values = ["50", "hello", false, null, "100px"];

for (let v of values) {
    console.log("Original:", v);

    console.log("Number:", Number(v));
    console.log("Boolean:", Boolean(v));
    console.log("String:", String(v));

}
