// practice of conditional and ternarys 
// Display "Bingo!" when the number is grater than 90 but less than 110
// otherwise Display "Miss". use if statment 
let points = 0;
/*
if (!(points > 90 && points < 110)) {
  console.log("Miss");
} else {
    console.log("BINGO!!")
}
*/
//The next example is using ternary 
let systemPoint = (!(points > 90 && points < 110)) ? "Miss" : "BINGO!!";
console.log(systemPoint);
