let count = 1;

for (let i = 1; i <= 5; i++) {
  row = "";
  for (let j = 1; j <= i; j++) {
    row += count + " ";
    count++;
  }
  console.log(row);
}
