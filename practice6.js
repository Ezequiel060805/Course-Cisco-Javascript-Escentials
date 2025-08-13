let contacts = [{
  name: "Maxwel Writer",
  phone: "6089273455",
  email: "faopisd@gimal.com"
},{
    name: "Raja Villareal",
    phone: "8974358329",
    email: "dsfuioerwt@gmail.com"
  },{
    name: "Helen Richards",
    phone: "7894328455",
    email: "fsdaujrfg@gmail.com"
  }
];
console.log("Welcome user, what you want to do?");
console.log("View the firts contact(1)?, second contact(2)? adding a new contact(3)?");
let input = prompt("Enter the option: (1),(2),(3)");
switch (input) {
  case (input=1):
    console.log(contacts[1].name);
    break;
  case (input = 2):
    console.log(contacts[2].name);
    break;
  case (input = 3):
    contacts.push({name: "user", phone: "78438795432", email: "uireijo34r@gmail.com"});
  default:
    console.log("Error: enter one of the three options.")
    break;
}
