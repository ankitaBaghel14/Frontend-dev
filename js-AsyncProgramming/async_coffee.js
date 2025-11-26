function randDelay() {
  return 1000 + Math.floor(Math.random() * 1001);
}
function maybeFail() {
  return Math.random() < 0.2;
}
function boilWater() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (maybeFail()) return rej("Boiling failed");
      console.log("Water boiled");
      res("Boiled water");
    }, randDelay());
  });
}
function brewCoffee(water) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (maybeFail()) return rej("Brewing failed");
      console.log("Coffee brewed");
      res("Brewed coffee");
    }, randDelay());
  });
}
function pourCup(coffee) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (maybeFail()) return rej("Pouring failed");
      console.log("Coffee poured into cup");
      res("Cup ready");
    }, randDelay());
  });
}
boilWater()
  .then(result => brewCoffee(result))
  .then(result => pourCup(result))
  .then(() => console.log("Coffee ready for the team!"))
  .catch(err => console.log("Coffee process failed:", err));
