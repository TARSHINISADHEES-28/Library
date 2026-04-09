export interface Library {
    id: number;
    author: string;
    title: string;
}
export declare class Book implements Library {
    id: number;
    author: string;
    title: string;
    constructor(id: number, author: string, title: string);
    display(): string;
}
export declare class Ebook extends Book {
    sizemb: number;
    constructor(id: number, author: string, title: string, sizemb: number);
    display(): string;
}
export declare class Print extends Book {
    copies: number;
    constructor(id: number, author: string, title: string, copies: number);
    display(): string;
}
//# sourceMappingURL=Librarymodule.d.ts.map