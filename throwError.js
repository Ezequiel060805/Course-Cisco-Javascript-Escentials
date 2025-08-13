//the last conditional is the case switch 
/*
 switch(expression) {
  case firts_match:
    YOUR CODE HERE;
      break;
  case second_match:
    YOUR CODE HERE;
    break;
  case third_match:
    YOUR COD HERE;
    break;
    default:
    YOUR CODE HERE
 }
 * */
//THE NEXT EXAMPLE OF CODE, JUST RUN IN A BROWSER, NOT IN CONSOLE
let gate = prompt("Choose gate: a, b, or c.");
let win = false;
switch (gate) {
  case "a":
    alert("Gate A: empty");
    break;
  case "b":
    alert("Gate B: main prize");
    break;
  case "c":
    alert("Gate C: empty");
    break;
  default:
    alert("No gate " + String(gate));
    break;
}
if (win) {
  alert("Winner");
}
