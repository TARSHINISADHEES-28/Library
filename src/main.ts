import {Book,Ebook,Print} from "./Librarymodule"
let p1=new Book(1,"Arnold","The narrow road");
let p2=new Ebook(2,"valmiki","the Ramayana",56);
let p3=new Print(3,"the holand","The piece",43);

console.log(p1.display());
console.log(p2.display());
console.log(p3.display());