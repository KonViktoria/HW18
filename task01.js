
// 1. Summa 
function getSumm1(number1, number2){
let res = number1 + number2;
return res
}
res = getSumm1(4, 5);
  console.log(res);

// 2. Subtract
const getSubtract1 = function(number1, number2){
  let res = number1 - number2;
  return res
}
res = getSubtract1(10, 8);
 console.log(res);

//  3. Multiply
function getMultiply1(count1, count2){
  let res = count1 * count2
  return res
}
res = getMultiply1(25, 10);
console.log(res);

// 4.Divide
const getDivide1 = function(number1, number2){
  let res = number1 / number2
  return res
}
res = getDivide1(50, 2);
console.log(res);

// 5. calculator /function-declaration

function calculator(number1, number2, operation){
 return operation(number1, number2);
}
console.log(calculator(10, 5, getSumm1 ));

// function-declaration
// function getSumm(number1, number2){
// let res = number1 + number2;
// return res
// }
// res = getSumm(4, 5);
//   console.log(res);

//   function getMultiply(count1, count2){
//   let res = count1 * count2
//   return res
// }
// res = getMultiply(25, 10);
// console.log(res);

// function  getSubtract(number1, number2){
// let res =number1 - number2
//   return res
// }
// res = getSubtract(25, 10);
// console.log(res);

// function getDivide(number1, number2){
//   let res = number1 / number2
//   return res
// }
// res = getDivide(50, 2);
// console.log(res);

// function-expression.
// const getSubtract = function(number1, number2){
//   let res = number1 - number2;
//   return res
// }
// res = getSubtract(10, 8);
//  console.log(res);

//  const getDivide = function(number1, number2){
//   let res = number1 / number2
//   return res
// }
// res = getDivide(50, 2);
// console.log(res);

// const  getSumm = function(number1, number2){
// let res = number1 + number2;
// return res
// }
// res = getSumm(4, 5);
//   console.log(res);

//   const  getSubtract = function(number1, number2){
// let res =number1 - number2
//   return res
// }
// res = getSubtract(25, 10);
// console.log(res);


// const calculator = function(number1, number2, operation){
//  return operation(number1, number2);
// }
// console.log(calculator(10, 5, getSumm ));


// =>
const getSubtract2 = (number1, number2) => number1 - number2;
console.log(getSubtract2(4, 5));

const getSubtract3 = (number1, number2) => {
    return number1 - number2;
}
console.log(getSubtract3(10, 5));