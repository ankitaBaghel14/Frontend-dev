function submitOrder() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (Math.random() < 0.5) return rej("Submit failed");
      res("Order submitted");
    }, 500);
  });
}
async function processOrder() {
  for (let i = 1; i <= 3; i++) {
    try {
      await submitOrder();
      console.log("Attempt " + i + ": Success");
      return;
    } catch (e) {
      console.log("Attempt " + i + ": Failed");
      if (i === 3) throw "Order could not be processed";
    }
  }
}
(async () => {
  try {
    await processOrder();
    console.log("Order processed");
  } catch (e) {
    console.log(e);
  }
})();
