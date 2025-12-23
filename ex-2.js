let studentProfile = {
  name: "John",
  age: 20,
  scores: {
    thai: 40,
  },
};

let studentScores = {
  math: 30,
  english: 70,
  tech: 100,
};

// ต้องขึ้นเป็นตัว key ก่อน จากนั้นค่อยเอา วาเลเอเบิ้ล ใส่เข้าไปใน key นั้น แบบผสม key ที่เราจะเจาะจงใส่เข้าไปด้วย และค่อยต่อข่้อมูล วาเลเอเบิ้ล ต่อไปอีก 1 ขั้น 

// Start coding here
let newStudentProfile = {...studentProfile ,scores:{...studentProfile.scores,...studentScores}};

console.log(newStudentProfile);
