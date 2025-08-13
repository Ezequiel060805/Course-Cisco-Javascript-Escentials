let error;
try {
  let a = b;
} catch (error) {
    console.log("Caught " + error); 
  //-> caught ReferenceErrror: b is not defined;
}
console.log("We handled the exception!");
// -> we handled the exception
// But if the error is a Syntax error, not works
//When we wanna to react to specific errors
// we use the below code:
let result = error instanceof ReferenceError;
// The code in a practice example:
let a = -2;
try {
  a= b;
} catch (error) {
  if (error instanceof ReferenceError){ 
    console.log("Reference error, reset a to -2");
    a = -2;
  } else {
      console.log("Other error - " + error);
  }
}
console.log(a); // 2
// Try finally
// this is other sintax:
a = 10;
try {
  a = 5;
} finally {
  console.log(a) // 5
}
console.log(a);
console.log("--------------------------------------------");
a = 10;
try {
  a = b;
} finally {
    console.log(a);
}
console.log(a);
console.log("-----------------------------------------");
// We can combined the finally with the cath, practice example: 
a = 10;
try {
  a = b;
} catch (error) {
    console.log("An error!");
} finally {
  console.log("Finally!");
}
console.log(a); // -> 10
// Why to use finally? 
// if the code of the catch fail too.
// Example :
a = 10;
try {
  a=b; // Firts ReferenceError
} catch (error) {
  try {
    console.log(b);
  }catch {
    console.log("second catch!");
  }
} finally {
  console.log("Finally!");
}
