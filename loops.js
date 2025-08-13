let n = 0;
while (n<101) {
  if (n>0)
    console.log(n);
    n += 10;
}
/*
 * This fragment of code, is succesful when you running in browser.
 *
 * let is over = false;
 * let counter = 1;
 * while (isOver != true){
 *  let continueLoop = confirm(`[${counter}] Continue the loop?`);
 *  isOver = continueLoop === true ? false : true;
 *  counter = counter + 1;
 * }
 */

/*
 * This is the last example of code, but in this ocaccion we optimiced
 *
 * let isOver = false;
 * let counter = 1;
 * while (!isOver) {
 *  isOver = !confirm(`[${counter++} Continue the loop?]`)
 * }*/
//The next loop is do while 
//this loop firts do one time something and after repeat that in a loop
/*
 * let isOver;
 * let counter = 1;
 * do {
   isOver = !confirm(`[${counter++}] Continue the loop?`);
 } while (!isOver);*/
//an example for console:
let condition = false;
while (condition) {
  console.log("A while loop iteration."); //never execute 
}
do {
  console.log("A do .... while loop iteration.");
} while (condition);

//The for in javascript is a little diferrent
//his sintax is
//for (initialization ; condition ; increment) {
//  block of code;
//}
for (let i = 0 ; i <10 ; i++) {
  console.log(i);
}
//If we do the before example with a while 
let i = 0;
while (i<10) {
  console.log(i);
  i++;
}
console.log("_--------------------------------------------------------------------------------");
let values = [10,30,50,100];
let sum = 0;
for (let i = 0; i < 4 ; i++) {
  sum += values[i];
}
console.log(sum); //-> 190
// -> example of loops with arrays
let names =[];
isOver = false;
while (!isOver) {
  let name = prompt("Enter another name or press cancel.");
  if (name != null) {
    names.push(name);
  } else {
    console.log("finsh")
    isOver = true;
  }
}
for (let i = 0 ; i < names.legth ; i++) {
  console.log(names[i]);
}
// Other example of all this:
let values = [10,30,50,100];
for (let i = 0 ; i < values.legth; i++) {
  console.log(values[i]);
}
for (let i = values.legth - 1 ; i >0 ; i--){
  console.log(values[i]);
}
for (let i = 0 ; i< values.legth ; i +=2) {
  console.log(values[i]);
}
// A new uknow example of how to use a for!!!
values = [10,30,50,100];
sum = 0;
for (let number of values) {
  sum += number;
}
console.log(sum) //->190
/*
 * IN SINTAX IS:
 * for (variable of array) {
 *  block of code;
 * }
 */
//Many versions of a for with arrays;
let user = {
  name: "Calvin",
  surName: "Henrys",
  age: 66,
  email: "calvinhart@dowly.org"
};
for (let key in user){
  console.log(key)  // -> name,surName, age, email 
};

