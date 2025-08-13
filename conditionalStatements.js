let isUserAlready = confirm("Are you already?");
console.log(isUserAlready);
if (isUserAlready){ //-> you can ignore this sintax and just write code missing the {}
  alert("User is already!");
} //->For good practices, use {}
let unitPrice = 10;
let pieces = prompt("How many pieces do you order?");
if (pieces>0){
  let total = unitPrice * pieces;
  console.log(total)
}
console.log(total); //->This causes an error, ir not define the global variable
//-----------------------another twice the logical operators
let userAge = 23;
let isFemale = false;
let points = 703;
let cartValue = 299;
if (userAge>21 && (cartValue >=300 || points >= 500)) {
  shippingCost = 0;
}
/* Ahother form what maybe will be a lot easier to read is:
if (userAge>21){
  if (cartValue >= 300 || points >=500) {
    shippingCost = 0;
  }
}
*/
console.log(shippingCost);
// Continue with the before example:
let isUserAlready = confirm("Are you already?");
if (isUserAlready) {
  console.log("User already!!");
}
if (isUserAlready == false) {
  console.log("User is not already:(");
} 
/*
 *
 * The last example can be write better, this is that better form:
 *
 * if (isUserAlready) {
 *  console.log("User already!!");
 * } else {
 *    console.log("User is not already");
 * }
 */

