function calculateOrder(price, quantity) {
  if (quantity <= 0) {
    return "Invalid quantity";
  }
  return price * quantity;
}

console.log(calculateOrder(30, 5)); // 150

console.log(calculateOrder(30, 0)); // ("Invalid quantity");

function calculateDiscount(total) {
  if (total >= 100) {
    return 15;
  }
  return 0;
}

console.log(calculateDiscount(150)); // 15
console.log(calculateDiscount(40)); // 0
console.log(calculateDiscount(100)); // 15

const order1Total = calculateOrder(30, 5);

const order1Discount = calculateDiscount(order1Total);

const order1Final = order1Total - order1Discount;

console.log("Order 1 final:", order1Final); //135

const order2Total = calculateOrder(20, 2);

const order2Discount = calculateDiscount(order2Total);

const order2Final = order2Total - order2Discount;

console.log("Order 2 final:", order2Final); // 40
