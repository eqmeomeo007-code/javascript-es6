function sum(num1 ,num2 ,...rest) {
  return num1 + num2 + rest.reduce(function(total, n){ 
    return total + n;
}, 0);
}

let result1 = sum(1, 2, 3, 4, 5, 6, 7, 8);
let result2 = sum(1, 2, 3, 4);

console.log(`Result ${result1}`);
console.log(`Result ${result2}`);

//return num1 + num2 + rest.reduce((total, n) => total + n, 0); 
// 🔑 กฎที่ 1 เปิด {body} ใหม่ = รับผิดชอบ return เอง 
// 🔑 กฎที่ 2 reduce ต้องมี callback ที่ return ค่า และ initial value อยู่นอก callback 