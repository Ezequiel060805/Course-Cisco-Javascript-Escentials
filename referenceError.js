let a = b; //-> Uncaught ReferenceError: 
// b is not define.
//
fun(); // ->Uncaught ReferenceError: fun is not define.
//
const someConstValue = 5;
someConstValue = 7; // -> Uncaught TypeError: Assignment to constant variable.
//
let someNumber = 10;
someNumber.length(); // -> Uncaught TypeError: is not a function 
//
let testArray1 = Array(10);
console.log(testArray1.length);
let testArray2 = Array(-1);
console.log(testArray2.length); // -> Uncaught rangeError: Invalid array length

