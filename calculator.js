//Basic calculator
let firtsNumber = Number(prompt("Enter firtss Number:"));
let secondNumbher = Number(prompt("Enter second number:"));
let operand = prompt("Enter operand (+,-,*,/)");
let result;

if (!Number.isNaN(firtsNumber) && !Number.isNaN(secondNumbher){
  switch (operand) {
    case "+":
      result = firtsNumber + secondNumbher;
      break;
    case "-":
      result = firtsNumber - secondNumbher;
      break;
    case "*":
      result = firtsNumber * secondNumbher;
      break;
    case "/":
      result = firtsNumber / secondNumbher;
      break;
    default:
      result = "Error: Uknow operand";
      break;
  } 
} else {
  result = "Error: at least one of the entered values is not a number.";
}
alert(result)

