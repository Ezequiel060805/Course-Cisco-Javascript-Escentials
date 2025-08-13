//if for example we create a function and that function 
//have error or the user try for example,
//enter a string in a function need a number
//
//is that type of ocaccions when apper THROW:
function factorial(n) {
  if (n > 20) {
    throw new RangeError("Max value 20");
  }
  let result = 1;
  for (; n>1 ; n--) {
    result = result * n ;
  }
  return result;
}
console.log(factorial(20)); // -> da su factorial
console.log(factorial(100)); // -> Uncaught RangeError: Max value 20

