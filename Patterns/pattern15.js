// for (let i = 1; i <= 5; i++) {
//   let row = "";

//   for (let j = 1; j <= 5 - i + 1; j++) {
//     row += String.fromCharCode(64 + j);
//   }

//   console.log(row);
// }

for (let i = 5; i >= 1; i--) {
  let row = "";

  for (let j = 1; j <= i; j++) {
    row += String.fromCharCode(64 + j);
  }

  console.log(row);
}
