let age = "19 years";

function testFunction() {
  var name = "Ezequiel";
  console.log("Hello");
  console.log(name);
  console.log("You have: ");
  console.log(age);
}
testFunction();
let counter = 100
console.log(counter); //100
{
  let counter = 200;
  console.log(counter); //200
}
console.log(counter); //100
console.log("-------------------------------------------------");
var new_counter = 100;
function newFuntion(){
  var new_counter = 200;
  console.log(new_counter);
}
console.log(new_counter); // -> 100
newFuntion(); // ->200
console.log(counter);  // ->100
// This is not a good practice programming, so don't do it ok?
console.log("-------------------------------------------------------------------------")
var height = 180;
console.log(height);  // -> 180
console.log(weight);  // -> Undefined
var weight = 70;
console.log(weight);  // ->70
