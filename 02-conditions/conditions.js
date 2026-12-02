const pizzaPrice = 100;
const quantity = 5;
const totalPrice = pizzaPrice * quantity;
// ЦІНА 500
let discount;
if (totalPrice >= 100) {
  discount = 15;
  console.log("Discount:", discount);
} else {
  discount = 0;
  console.log("Discount: 0");
}
const finalPrice = totalPrice - discount;

console.log("Total:", finalPrice);
// прогноз 485
const isPaid = true;
if (isPaid) {
  console.log("Order confirmed");
} else {
  console.log("Waiting for payment");
}
