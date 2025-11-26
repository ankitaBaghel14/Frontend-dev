function randDelay() {
  return 1000 + Math.floor(Math.random() * 1001);
}
function maybeFail() {
  return Math.random() < 0.2;
}
function takeOrder() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (maybeFail()) return rej("takeOrder failed");
      res("Order taken");
    }, randDelay());
  });
}
function prepare() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (maybeFail()) return rej("prepare failed");
      res("Food prepared");
    }, randDelay());
  });
}
function pack() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (maybeFail()) return rej("pack failed");
      res("Package ready");
    }, randDelay());
  });
}
function dispatch() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (maybeFail()) return rej("dispatch failed");
      res("Out for delivery");
    }, randDelay());
  });
}
function deliver() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (maybeFail()) return rej("deliver failed");
      res("Delivered");
    }, randDelay());
  });
}
async function runPipeline() {
  console.log("Start Pipeline");
  try {
    console.log("Step 1:", await takeOrder());
    console.log("Step 2:", await prepare());
    console.log("Step 3:", await pack());
    console.log("Step 4:", await dispatch());
    console.log("Delivery completed!");
  } catch (e) {
    console.log("Pipeline failed!");
  }
}
runPipeline();
