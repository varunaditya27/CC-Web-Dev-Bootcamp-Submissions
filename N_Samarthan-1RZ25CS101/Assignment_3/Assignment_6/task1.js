let Success = true;
const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        if (Success) {
            resolve("operation successful!");
        } else {
            reject("operation failed!");
        }
    }, 2000);
});
async function runOperation() {
    try {
        const result = await myPromise;
        console.log("Result: ", result);
    } catch (error) {
        console.error("Error: ", error);
    }
}
runOperation();