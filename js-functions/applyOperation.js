function applyOperation(numbers, operation) {
    return operation(numbers)
}

function doubleNums(nums) {
    return nums.map(n => n * 2)
}

function squareNums(nums) {
    return nums.map(n => n * 2)
}

console.log(applyOperation([1,2,3,4], doubleNums))
console.log(applyOperation([1,2,3,4], squareNums))
