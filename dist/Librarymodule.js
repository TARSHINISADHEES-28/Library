"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Print = exports.Ebook = exports.Book = void 0;
class Book {
    id;
    author;
    title;
    constructor(id, author, title) {
        this.id = id;
        this.author = author;
        this.title = title;
    }
    display() {
        return "Book id:" + this.id + "the author name:" + this.author + "the title name:" + this.title;
    }
}
exports.Book = Book;
class Ebook extends Book {
    sizemb;
    constructor(id, author, title, sizemb) {
        super(id, author, title);
        this.sizemb = sizemb;
    }
    display() {
        return super.display() + "with this mb" + this.sizemb;
    }
}
exports.Ebook = Ebook;
class Print extends Book {
    copies;
    constructor(id, author, title, copies) {
        super(id, author, title);
        this.copies = copies;
    }
    display() {
        return super.display() + "with copies of book" + this.copies;
    }
}
exports.Print = Print;
//# sourceMappingURL=Librarymodule.js.map