let space = 2 * (5 - 1);
for (let i = 1; i <= 5; i++) {
  let row = "";

  for (let j = 1; j <= i; j++) {
    row += j;
}

for (let k = 1; k <= space; k++) {
    row += " ";
  }

  for (let l = i; l >= 1; l--) {
    row += l;
  }

  console.log(row);
  space -= 2;
}
