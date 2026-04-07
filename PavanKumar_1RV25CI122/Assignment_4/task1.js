const myPromise = new Promise((resolve, reject) => {
  const success = true;
  setTimeout(() => {
    if (success) {
      resolve('Operation Successful!');
    } else {
      reject('Operation Failed!');
    }
  }, 2000);
});
myPromise
  .then(result => console.log(result))
  .catch(error => console.log(error));
