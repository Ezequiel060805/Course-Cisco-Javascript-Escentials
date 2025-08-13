//CREATE LIST OF CONSTACTS
const Contacts = [
  { id: 1, name: "Maxwel Write", phone: "(0191)7196495", email: "curabitur.egestas.nunc@nonummyac.co.uk"},
  { id: 2, name: "Raja Villareal", phone: "08663982895", email: "posuere.vulputate@sed.com"},
  { id: 3, name: "Helen Richards", phone: "08001111", email: "libero@convallis.edu"}
]
//FUNCTION FOR CREATE CONSTACTS
function addContact(id,name, phone, email) {
  const new_contact = {
    id: id, name: name, phone: phone, email: email
  }
  Contacts.push(new_contact);
}

//CALLING CONSTACTS
console.log(Contacts);
addContact(4,"Ezequiel Castellanos", "6531379774", "user.anon.contacts@pronton.me");
console.log(Contacts);
