function greetUser(name, age) {
  return `Hello ${name}, you are ${age} years old.`;
}
console.log(greetUser("Grace", 16)); 

function checkEvenOrOdd(number) {
  return number % 2 === 0 ? "Even" : "Odd";
}
console.log(checkEvenOrOdd(7)); 
console.log(checkEvenOrOdd(10));

function calculateGrade(score) {
  if (typeof score !== "number" || isNaN(score)) return "Invalid Score";
  if (score < 0 || score > 100) return "Invalid Score";
  if (score >= 70) return "A";
  if (score >= 60) return "B";
  if (score >= 50) return "C";
  if (score >= 45) return "D";
  if (score >= 40) return "E";
  return "F";
}
console.log(calculateGrade(76));
console.log(calculateGrade(101));

function multiplicationTable(number) {
  const result = [];
  for (let i = 1; i <= 12; i++) {
    result.push(number * i);
  }
  return result;
}
console.log(multiplicationTable(3));