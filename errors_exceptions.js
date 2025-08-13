let sX = prompt("Enter first number:");
let sY = prompt("Enter second number:");
let x = Number(sX);
let y = Number(sY);
if (Number.isFinite(x) && Number.isFinite(y) && y != 0 );
  console.log(x / y);
} else {
    console.log("Error: incorrect argument.");
}

