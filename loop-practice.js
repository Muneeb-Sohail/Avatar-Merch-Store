// loop-practice.js - run with: node loop-practice.js (or paste into the browser console)
// do...while runs its body once BEFORE checking the condition, so an empty array
// would be read at index 0 (undefined). The guard prevents that.
function sumPrices(items) {
  if (items.length === 0) {
    console.log("Empty array: nothing to process.");
    return 0;
  } // guard
  let total = 0;
  let i = 0;
  do {
    total += items[i].price;
    console.log("Added " + items[i].name + ", running total " + total);
    i++;
  } while (i < items.length);
  return total;
}
console.log(
  "Total:",
  sumPrices([
    { name: "Tea", price: 6000 },
    { name: "Trek", price: 15000 },
  ]),
);
console.log("Total:", sumPrices([]));
