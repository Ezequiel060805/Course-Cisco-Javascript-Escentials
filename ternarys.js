//Conditional operators and ternarys 
let price = 100;
let shippingCost;
if (price > 50) {
  shippingCost = 0;
} else {
  shippingCost = 5;
}
console.log(`Price = ${price}, shipping = ${shippingCost}`);  //-> price = 100 and shipping = 0;

//If we wanna rewriten the same code but looking more easier to read :
//use ternarys
price = 100;
shippingCost = price > 50 ? 0: 5;
console.log(`price = ${price}, shipping = ${shippingCost}.`);
//three elements, 
//the  firts element is the Conditional
//
//the second element is the output to a TRUE state
//
//the third element is the output to a FALSE state 
let start = confirm("Start?");
let message = start ? "Here we go?" "Aborted";
alert("message");

