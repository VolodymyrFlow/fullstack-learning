const expenses = [12, 5, 40];
function getTotal(list) {
  let total = 0;
  for (let i = 0; i < list.length; i++) {
    total = total + list[i];
  }
  return total;
}

console.log("Total expenses:", getTotal(expenses)); // 57
