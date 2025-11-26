function fetchBugs(callback) {
  setTimeout(() => callback(["UI glitch", "API timeout", "Login failure"]), 1000);
}
function getBugs() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (Math.random() < 0.25) return rej("API Error");
      res(["UI glitch", "API timeout", "Login failure"]);
    }, 1000);
  });
}
getBugs()
  .then(bugs => console.table(bugs))
  .catch(err => console.log("Failed to fetch bugs:", err));
