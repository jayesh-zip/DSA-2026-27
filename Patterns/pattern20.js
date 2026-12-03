let n = 5;
let space = 2 * n - 2;

for (let i = 1; i <= 2 * n - 1; i++) {
  let row = "";
  let stars = i <= n ? i : 2 * n - i;

  for (let j = 1; j <= stars; j++) {
    row += "*";
  }

  for (let k = 1; k <= space; k++) {
    row += " ";
  }

  for (let j = 1; j <= stars; j++) {
    row += "*";
  }
  if (i < n) {
    space -= 2;
  } else {
    space += 2;
  }

  console.log(row);
}
