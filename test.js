
let mang = [5, 3, 8, 5, 2, 5, 9, 1, 5, 7, 4, 5, 6, 3, 5];

console.log('Mảng ban đầu:', mang);


let k = Number(prompt('Nhập số nguyên k cần đếm:'));


let demSoLan = 0;

for (let i = 0; i < mang.length; i++) {
  if (mang[i] === k) {
    demSoLan++;
  }
}

alert(`Số ${k} xuất hiện ${demSoLan} lần trong mảng.`);