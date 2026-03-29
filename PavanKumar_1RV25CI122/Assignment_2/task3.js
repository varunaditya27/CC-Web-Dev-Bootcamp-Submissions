let count = 5;
const countdown = setInterval(() => {
  console.log(count);
  if (count <= 0) {
    console.log("Time's up!");
    clearInterval(countdown);
  }
  count -= 1;
}, 1000);
