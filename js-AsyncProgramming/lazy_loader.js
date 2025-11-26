function loadProfile() { return new Promise((res, rej) => setTimeout(() => { if (Math.random() < 0.3) return rej("Profile failed"); res("Profile Loaded"); }, 2000)); }
function loadPosts() { return new Promise((res, rej) => setTimeout(() => { if (Math.random() < 0.3) return rej("Posts failed"); res("Posts Loaded"); }, 1500)); }
function loadMessages() { return new Promise((res, rej) => setTimeout(() => { if (Math.random() < 0.3) return rej("Messages failed"); res("Messages Loaded"); }, 1000)); }
const start = Date.now();
Promise.allSettled([loadProfile(), loadPosts(), loadMessages()]).then(results => {
  results.forEach((r,i) => {
    if (r.status === "fulfilled") console.log("Module", i+1, "succeeded:", r.value);
    else console.log("Module", i+1, "failed:", r.reason);
  });
  const end = Date.now();
  console.log("Total time (ms):", end - start);
});
