export interface Library{
    id:number;
    author:string;
    title:string;

}
export class Book implements Library{
    id:number;
    author:string;
    title:string;
    constructor(id:number,author:string,title:string){
        this.id=id;
        this.author=author;
        this.title=title;
    }
    display():string{
        return "Book id:"+this.id+"the author name:"+this.author+"the title name:"+this.title;
    }

}
export class Ebook extends Book{
    sizemb:number;
    constructor(id:number,author:string,title:string,sizemb:number){
        super(id,author,title);
        this.sizemb=sizemb;
    }
    display():string{
        return super.display()+"with this mb"+this.sizemb;
    }
}
export class Print extends Book{
    copies:number;
    constructor(id:number,author:string,title:string,copies:number){
        super(id,author,title);
        this.copies=copies;
    }
    display():string{
        return super.display()+"with copies of book"+this.copies;
    }
}