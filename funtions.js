//funtion validation 
function getMeanTemp(temperatures) {
  if (!(temperatures instanceof Array)) {
    return NaN;
  }
  let sum = 0;
  for (let i = 0; i < temperatures.length; i++ ) {
    sum += temperatures[i];
  }
  return sum / temperatures.length;
}
console.log(getMeanTemp(10)); // -> NaN
console.log(getMeanTemp([10,30])); // -> 20
//
//funtion RECURSION 
function factorial (n) {
  let result = 1;
  while (n > 1) {
    result *= n;
    n--;
  }
  return result
}
console.log(factorial(6));// -> 720
// other form to code is the below example:
function Factorial(n) {
  return n > 1 ? n * factorial(n-1) : 1;
}
console.log(Factorial(6)) // -> 720

// We can do many things with functions; 
function showMessage(message) {
  console.log(`message: ${message}`);
}
let sm = showMessage; //Is possible rename a funciton (but i don't recommend that)
sm("this works!!");
console.log(typeof sm)// -> funtion
//when we assighn a function to a variable, we assign the result to the variable
function add(a,b) {
  return a+b;
}
let myAdd = add;
console.log(myAdd(10,30));
console.log(add(10+30));
// In the before example we assign the funtion to the variable, so we can do in the declaration:
let _myAdd = function add(a,b) {
  return a + b;
}
console.log(_myAdd(10,30));
function operation(func, firts, second) {
  return func(firts, second);
}
myAdd = function(a+b){
  return a + b;
}
console.log(operation(myAdd, 10, 30));
console.log(operation(function(a,b){
  return a * b;
}, 10, 20)); // -> 200

