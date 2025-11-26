const menu = {
  pizza: 200,
  burger: 120,
  fries: 80,
  coffee: 100
};
function calculateBill(orderItems) {
  const prices = orderItems.map(item => {
    if (!menu[item]) throw "Invalid item: " + item;
    return menu[item];
  });
  const total = prices.reduce((a, b) => a + b, 0);
  return total;
}
try {
  const bill = calculateBill(["pizza", "coffee", "fries"]);
  console.log("Total Bill:", bill);
} catch (e) {
  console.log("Error:", e);
}
try {
  const bill2 = calculateBill(["burger", "cake"]);
  console.log("Total Bill:", bill2);
} catch (e) {
  console.log("Error:", e);
}
