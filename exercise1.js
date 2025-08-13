//Define const variables
const rosePrice = 8;
const lilyPrice = 10;
const tulipPrice = 2;
//Define variables
let numberOfRoses = 70;
let numberOfLilies = 50;
let numberOfTulips = 120;

let rosesValue = rosePrice * numberOfRoses;
let liliesValue = lilyPrice * numberOfLilies;
let tulipsValue = tulipPrice * numberOfTulips;

let total = rosesValue + liliesValue + tulipsValue;
//Define functions
function DisplayRegister(name,cost,quantity,totalValue){
  console.log(name,"- unit price:",cost,", quantity:",quantity,", value:",totalValue);
}
//Here we call back the function:
DisplayRegister("Rose",rosePrice,numberOfRoses,rosesValue);
DisplayRegister("Lily",lilyPrice,numberOfLilies,liliesValue);
DisplayRegister("Tulip",tulipPrice,numberOfTulips,tulipsValue);
console.log("Total:",total);
//UPDATE
console.log("-------------------------------------------------------------------------------------------------------")
numberOfRoses = numberOfRoses - 20;
numberOfLilies = numberOfLilies - 30;
DisplayRegister("Rose",rosePrice,numberOfRoses,rosesValue);
DisplayRegister("Lily",lilyPrice,numberOfLilies,liliesValue);
DisplayRegister("Tulip",tulipPrice,numberOfTulips,tulipsValue);
console.log("Total:",total);
