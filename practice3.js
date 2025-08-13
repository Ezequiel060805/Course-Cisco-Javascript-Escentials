let testObj = {
  nr:600,
  str:"text"
};
console.log(typeof testObj);  //->object
console.log(testObj.nr);
console.log("-------------------------------------------------------------------------------");
//------------------------------------------------------------------------------------------------ 
//This is how we can save the information,but we have a problem
let name1 = "Calvin";
let surName1 = "Hart";
let age1 = 66;
let email1 = "Calvindestrozaputas123@hotmail.com";
//What happen if we have 1000 of this, how do you know who is who?
let name2 = "Ezequiel";
let surName2 = "Leyva";
let age2 = 40;
let email2 = "anon.user@gmail.com";
//the next example is an object, thats the solution
let user1 = {
  name: "Calvin",
  surName: "Aristoputas",
  age: 60,
  email: "paquitoperez123@gmail.com"
}
//the before is an object, but we can make an array of objects 
let users =[
  {id:1, name: "Jesus", age: 20 },
  {id:2, name: "Alberto", age: 30},
  {id:3, name: "Norma", age: 50}
];
// How to manipulate an existing object?
console.log(user1.email); //-> "paquitoperez123@gmail.com"
delete user1.email
console.log(user1.email); // -> undefined
// Now if turn of enter in more details about arrays -> []
let days = ["sun", "Mon","Tue","Wed","Thu","Fri","Sat"];
console.log(days[0]);
console.log(days[2]);
days[0]="Sunday";
console.log(days[0]); // ->Sunday
let emptyArray = [];
console.log(emptyArray[0]); // -> undefined
console.log("-------------------------------------------------------------------------------------------------");
// ------------------------------------------------------------------------------------------------------- 
let animals = []; //here declared an empty array
console.log(animals[0]);  // -> undefined
animals[0]="Jaguar";
console.log(animals[0]);
animals[2]="Dog";
// As you can see we can just add position didn't following an order 
console.log(animals[1]);// -> undefined
console.log(animals[2]); // -> Dog
console.log("--------------------------------------------------------------------------------");
console.log(users[1]);
console.log("--------------------------------------------------------------------------------");
let day = "saturday";
console.log(typeof days); // -> object
console.log(typeof day);  //  -> string 
console.log("--------------------------------------------------------------------------------");
console.log(days instanceof Array);
console.log(day instanceof Array);
console.log("--------------------------------------------------------------------------------");
//--------Funtions of arrays---------------
//
//--length();
//This metod is return the number of the position of one element inside of an object
let names = ["Olivia", "Emma", "Mateo", "Samuel"];
console.log(names.length);

console.log(names[2].length);
console.log(names.indexOf("Mateo"));
console.log(names.indexOf("Olivia"));
console.log(names);
//--push();
//this metod given an argument at the end of the array
names.push("Roberta");

console.log("After use push metod:",names);
//--Unshift();
//This metod given an argument at the beginning of the array
names.unshift("Victor");
console.log("After using unshift metod:",names);
//--Pop();
//this metod remove the last element of the array and return in display in terminal the element.
let name=names.pop();
console.log("After using metod pop, this is the return:",name);
//names.pop();
//console.log(names);
//--The before sintax give an error.
//
//
//--Shift 
//This works similarly to pop, but in this case remove the element of the 
//beginning of the array
name = names.shift();
console.log("After using metod shift, this is the return:",name);
//
//--reverse();
//change the order to reverse(of the array)
console.log("This is the output of the method reverse",names.reverse());
//
//--slice();
//This metod create a new array, with the elements we select 
//
//but the number we input in the metod is the limit for the new array
let n1 = names.slice(2);
console.log("This is the output of the metod slice",n1);
//
//we can create a new array with a range of the original array
let n2 = names.slice(1,3);
console.log("metod slice, using a range of the original array:",n2 );
//
//we can use negative numbers in slice, this is the output
let n3 = names.slice(-1);
console.log("This is the output(slice) but using an negative number (-1)",n3);
//
//--concat();
//Create a new array with 2 before arrays, for example:
let otherNames = [
  "Willian",
  "Exatron",
  "Jane",
  "Megatron"
];  // -> This is the other array, for simplicity, array 2.
let allNames = names.concat(otherNames);

console.log("-------------------------------------------------------------------------");
console.log("This is the firts array:",names);
console.log("This is the second array:",otherNames);
console.log("This is the output of concat:",allNames);

