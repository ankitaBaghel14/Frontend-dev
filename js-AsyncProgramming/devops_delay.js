function serverA() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (Math.random() < 0.2) return rej("Server A failed");
      res("Server A done");
    }, 2000);
  });
}
function serverB() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (Math.random() < 0.2) return rej("Server B failed");
      res("Server B done");
    }, 3000);
  });
}
Promise.all([serverA(), serverB()])
  .then(() => console.log("Deployment completed for all servers"))
  .catch(err => console.log("Deployment failed for some server:", err));
Promise.race([serverA(), serverB()])
  .then(fast => console.log("Fastest response:", fast))
  .catch(err => console.log("Fastest response error:", err));
