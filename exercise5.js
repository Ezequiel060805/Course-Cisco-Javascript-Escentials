//write a piece of code numbers form 100 to 0, but in steps of 10 o 10
/*
let input;
for (let numbers = 0 ; numbers < 101 ; numbers += 10) {
  console.log(numbers);
  let flag = false;
  while (flag == true){
    input = prompt("Do you want to continue?(Y o N)");
    if (input == "Y"){
      flag = true;
    }else if(input == "N"){
      flag = true;
      numbers = 101;
    }else {
      console.log("Error: Uknow character.")
    }
  };
};
*/
let numbers = [21, 45, 100, 12, 11, 78, 61, 4, 39, 22];
for (i = 0 ; i < numbers.length ; i++) {
  if (numbers[i] % 2 ==0) {
    console.log(numbers[i], `- That number is in position: ${i}`);
  };
};
// next example:

