function design(cb) {
  setTimeout(() => cb(null, "design done"), 1000);
}
function build(cb) {
  setTimeout(() => cb(null, "build done"), 1000);
}
function test(cb) {
  setTimeout(() => cb(null, "test done"), 1000);
}
function deploy(cb) {
  setTimeout(() => cb(null, "deploy done"), 1000);
}
function celebrate(cb) {
  setTimeout(() => cb(null, "celebrate done"), 1000);
}
design(function(e,r1){
  if(e) return console.log("err",e);
  build(function(e2,r2){
    if(e2) return console.log("err",e2);
    test(function(e3,r3){
      if(e3) return console.log("err",e3);
      deploy(function(e4,r4){
        if(e4) return console.log("err",e4);
        celebrate(function(e5,r5){
          if(e5) return console.log("err",e5);
          console.log("All done (callbacks)");
        });
      });
    });
  });
});
function designP() {
  return new Promise(res => setTimeout(() => res("design done"), 1000));
}
function buildP() {
  return new Promise(res => setTimeout(() => res("build done"), 1000));
}
function testP() {
  return new Promise(res => setTimeout(() => res("test done"), 1000));
}
function deployP() {
  return new Promise(res => setTimeout(() => res("deploy done"), 1000));
}
function celebrateP() {
  return new Promise(res => setTimeout(() => res("celebrate done"), 1000));
}
async function runPipeline() {
  try {
    console.log(await designP());
    console.log(await buildP());
    console.log(await testP());
    console.log(await deployP());
    console.log(await celebrateP());
    console.log("All done (async/await)");
  } catch (err) {
    console.log("Pipeline error", err);
  }
}
runPipeline();
