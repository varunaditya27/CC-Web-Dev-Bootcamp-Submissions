let ticks = 0;
const interval = setInterval(() => {
  ticks += 1;
  console.log('Tick...');
  if (ticks >= 5) {
    clearInterval(interval);
    console.log('Stopped!');
  }
}, 1000);
