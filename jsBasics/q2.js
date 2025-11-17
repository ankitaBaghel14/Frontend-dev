let name = "Ankita";
let age = 21;
let isStudent = true;
let skills = ["JS", "HTML"];
let details = { city: "Bhopal" };
let emptyValue = null;
let notDefined;

console.table({
    name: { value: name, type: typeof name },
    age: { value: age, type: typeof age },
    isStudent: { value: isStudent, type: typeof isStudent },
    skills: { value: skills, type: "array" },
    details: { value: details, type: typeof details },
    emptyValue: { value: emptyValue, type: "null" },
    notDefined: { value: notDefined, type: "undefined" }
});
