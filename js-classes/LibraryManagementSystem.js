class Book {
    constructor(title, author, ISBN, isIssued = false) {
        this.title = title;
        this.author = author;
        this.ISBN = ISBN;
        this.isIssued = isIssued;
    }

    issueBook() {
        if (!this.isIssued) {
            this.isIssued = true;
            console.log("The book has been issued");
        } else {
            console.log("Book is already issued");
        }
    }

    returnBook() {
        this.isIssued = false;
        console.log("The book has been returned.");
    }
}

const books = [
    new Book("Harry Potter and the Philosopher's Stone", "J.K. Rowling", "001"),
    new Book("Harry Potter and the Chamber of Secrets", "J.K. Rowling", "002", true),
    new Book("Harry Potter and the Prisoner of Azkaban", "J.K. Rowling", "003")
];

console.log("Available Books:");
books
    .filter(book => !book.isIssued)
    .forEach(book => console.log(`${book.title} (${book.ISBN})`));

function issueByISBN(isbn) {
    const book = books.find(b => b.ISBN === isbn);
    if (book) book.issueBook();
    else console.log("Book not found.");
}

issueByISBN("003");
