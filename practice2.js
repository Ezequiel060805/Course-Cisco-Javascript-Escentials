// TYPES OF DATA IF JAVASCRIPTS (CISCO)
let year = 1990;
console.log(typeof year); // -> number
console.log(typeof 1991); // -> number

let name = "Alice"; 
console.log(typeof name); // -> string
console.log(typeof "Bob"); // -> string

let typeofYear = typeof year;
console.log(typeofYear);  // -> number
console.log(typeof typeofYear); // -> string

//----------------------------------------------BOOLEAN--------------------------
let isDataValid = true;
let isStringTooLong = false;
let isGameOver = false;
continueLoop = true;

console.log(false); // ->false
console.log(typeof false);  // -> boolean 
console.log(isDataValid);
console.log(typeof isDataValid);
//-----------------------------------------NUMBER-----------------------------------
year = 1991;
let delayInSeconds = 0.00016;
let area = (16 * 3.14);
let halfArea = area / 2;

console.log(year);  // -> 1991;
console.log(typeof year)  // -> number;
console.log("---------------------------------------------------------")
let a = 10; // Decimal number
let b = 0x10; //Hexadecimal
let c = 0o10;  //Octal 
let d = 0b10; //Binary

console.log(a); //10
console.log(b); //16
console.log(c); //8
console.log(d); // 2

let x = 9e3;
let y = 123e-5;

console.log(x); //9000
console.log(y); //0.00123
// In adition to regular numbers in JAVASCRIPT, we use three additional especial values
// (infinite, -infinite and NaN(not a number))
let j = 1/0;
let k = -Infinity;

console.log(j); // Infinity
console.log(k); // -Infinity
console.log(typeof j) // number
console.log(typeof k);  // number

let s = "It's not a number";
let n = s * 10;
console.log(n); // -> NaN
console.log(typeof n);  // -> number
console.log("---------------------------------------------------------------------------------------------------------")
//--------------------------------------------------NUMBER-----------------------------------
let country = "Malawi";
let continent = 'Afrika';

console.log(country);
console.log(continent);
console.log(typeof country);
console.log(typeof continent);

let sentence = `${country} is located in ${continent}`;
console.log(sentence);
console.log("------------------------------------------------------------------------------------------------------------")
console.time();
console.log("test console");
console.timeEnd();  // default: 0.108154296875
console.log("------------------------------------------------------------------------------------------------------")
// Convertion of numbers 
const num = 42;

const strFromNum1 = String(num);
const strFromNum2 = String(8);
const strFromBool = String(true);
const numFromString = Number("312");
const boolFromNumber = Boolean(0);











