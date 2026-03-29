const wait = (text, ms) => new Promise(resolve => setTimeout(() => resolve(text), ms));
async function runAll() {
  const user = await wait('User loaded', 1000);
  console.log(user);
  const orders = await wait('Orders loaded', 2000);
  console.log(orders);
  const products = await wait('Products loaded', 3000);
  console.log(products);
  console.log('All done!');
}
runAll();
