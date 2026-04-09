"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Librarymodule_1 = require("./Librarymodule");
let p1 = new Librarymodule_1.Book(1, "Arnold", "The narrow road");
let p2 = new Librarymodule_1.Ebook(2, "valmiki", "the Ramayana", 56);
let p3 = new Librarymodule_1.Print(3, "the holand", "The piece", 43);
console.log(p1.display());
console.log(p2.display());
console.log(p3.display());
//# sourceMappingURL=main.js.map