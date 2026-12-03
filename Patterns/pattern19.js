let n = 5;
for (let i = 0; i < n; i++) {
  let row = "";

  for (let j = 0; j < n - i; j++) {
    row += "*";
  }

  for (let k = 0; k < 2 * i; k++) {
    row += " ";
  }

  for (let j = 0; j < n - i; j++) {
    row += "*";
  }

  console.log(row);
}

for (let i = n; i > 0; i--) {
  let row = "";

  for (let j = 0; j < n - i + 1; j++) {
    row += "*";
  }

  for (let k = 0; k < 2 * i - 2; k++) {
    row += " ";
  }

  for (let j = 0; j < n - i + 1; j++) {
    row += "*";
  }

  console.log(row);
}
