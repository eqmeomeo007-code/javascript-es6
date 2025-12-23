// Exercise #6: Nullish Coalescing

let height = undefined;
let result;

let definedOrNot = function(height){
   return height ?? "Height is not defined"; // คือการที่ถ้า ค่า เป็น undefined หรือว่า null จะแสดงข้อความ  "Height is not defined" นั้นเอง 
}

result = definedOrNot(height);

//definedOrNot(180);   // 180
//definedOrNot(0);     // 0
//definedOrNot("");    // ""
//definedOrNot(null);  // "Height is not defined"
//definedOrNot();      // "Height is not defined"

// ||  = "ไม่มีค่า" แบบกว้างมาก
// ??  = "ไม่มีค่า" แบบแคบมาก (null / undefined เท่านั้น)



console.log(result); //  Result ควรจะได้ออกมาเป็น “Height is not defined”

