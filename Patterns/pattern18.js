for (let i = 1; i <= 5; i++) {
    let row = "";
    let count = 5 - i + 1;

    for(let j = 0; j < i; j++) {
        row += String.fromCharCode(64 + count);
        count ++;
    }

    console.log(row);
}
