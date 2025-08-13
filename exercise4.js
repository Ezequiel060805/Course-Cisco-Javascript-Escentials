//tickets of train 
let ticket = {
  fromStation: "New York",
  toStation: "New Angeles",
  price: 10
};
let person = {
  name: "Edward Eric",
  surName: "Mustang",
  purchase: ticket
};
console.log(person);
//Exercise 2
books=[{
  name: "Speaking javascript",
  autor: "Axel Rauschr",
  pages: 460
},
{
  name: "Programming javaScript Aplicattions",
  autor: "Eric Elliot",
  pages: 254
},
{
  name: "Undestand ECMAScript 6",
  autor: "Nicholas C. Zakas",
  pages: 352
}
];
console.log(books)
books.push({
  name: "Learning javaScript Desing Patterns", 
  autor: "Addy Osmari",
  pages: 254
}
);
console.log("After add a book:",books)
console.log("--------------------------------------------------------------------------------------------");
//copy a book with slice();
let copyBook = books.slice(-1);
console.log(copyBook);
// one missing book so, you have to erase from data base 
console.log("-----------------------------------------------------------------------------------------");
let countBooks = books.length;
console.log("The total of books is:",countBooks);
//delete books[0];
console.log(books);
for(let i = 0;i<countBooks;i++){
  console.log(books[i].name);
}
let x = 0x21;
console.log(x);
