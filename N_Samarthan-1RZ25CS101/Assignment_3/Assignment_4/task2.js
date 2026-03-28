let success = true;
const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        if (success) {
            resolve("Operation successful!");
        } else {
            reject("Operation failed!");
        }
    }, 2000);
});
myPromise
.then(result => {
    console.log("Step 1 -Got result :", result);
})
.then(upper =>{console.log("Step 2 - Upper case result:", upper)
    return "Done: "+ upper;
})
.then(finalMsg =>{console.log("Step 3 - Final:", finalMsg)})
.catch(error => {
    console.error("Error:", error);
});