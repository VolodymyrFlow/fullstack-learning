for (let i = 1; i <= 5; i++) {
  console.log("Pizza", i, "is ready");
}
// прогноз 5 разів, останнє i = Pizza 5 is ready
let total = 0;
for (let i = 1; i <= 4; i++) {
  total = total + 25;
}
console.log("Total price:", total);
// прогноз Total price 100

let promoTotal = 0;

for (let i = 1; i <= 5; i++) {
  if (i <= 3) {
    promoTotal = promoTotal + 25;
  } else {
    promoTotal = promoTotal + 20;
  }
}
console.log("Promo total:", promoTotal); // 115

let tipsTotal = 0;

for (let i = 1; i <= 6; i++) {
  let tips;

  if (i <= 4) {
    tips = 10;
  } else {
    tips = 30;
  }

  console.log("Table", i, "tip:", tips);

  tipsTotal = tipsTotal + tips;
}
console.log("Total tips:", tipsTotal); // 100
