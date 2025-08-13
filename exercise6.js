/*
let numbers = [50,10,40,30,20];
function compareNumbers(a, b) {
  let retVal = 0;
  if (a < b) {
    retVal = -1;
  }else if (a > b) {
    retVal = 1;
  }
  return retVal;
}
let sorted = numbers.sort(compareNumbers);
console.log(sorted);
//Try to modify the most posible the before code, but doing the same things
numbers = [50,10,40,20,30];
let new_numbers = numbers.sort();
console.log(new_numbers);
*/
function test(counter) {
     console.log("test");
     if (counter > 0)
         test(--counter);
}
test(3);

