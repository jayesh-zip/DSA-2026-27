for (let i = 0; i < 5; i++) {
  let row = "";

  for (let j = 0; j < 5 - i - 1; j++) {
    row += " ";
  }

  let count = 0;

  for (let k = 0; k < 2 * i + 1; k++) {
    row += String.fromCharCode(65 + count);

    if (k < i) {
      count++;
    } else {
      count--;
    }
  }

  console.log(row);
}
