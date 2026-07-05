const express = require('express');
const app = express();

//Middleware to parse JSON
app.use(express.json());

//in-memory database
let books = [
    {id: 1, title: '1984', author: 'George Orwell' },
    {id: 2, title: 'The Great Gatsby', author: 'F.Scott Fitzgerald' }
];

//Routes


//Get all books
app.get('/books', (req, res) => {
    res.json(books);
});

//Get a book by ID
app.get('/books/:id', (req, res) => {
    const book  = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).send('Book not found');
    res.json(book);
});

//Create a new book
app.post('/books', (req, res) => {
    const book = {
        id: books.length +1,
        title: req.body.title,
        author: req.body.author,
    };
    books.push(book);
    res.status(201).json(book);
});

//Update a book by ID
app.put('/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if(!book) return res.status(404).send('Book not found');

    book.title = req.book.title;
    book.author = req.book.author;
    res.json(book);
});

//Delete a book by ID
app.delete('/books/:id' , (req,res) => {
    const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));
    if(bookIndex === -1) return res.status(404).send('Book not found');

    const deletedBook = books.splice(bookIndex, 1);
    res.json(deletedBook);
});

//Start the server
const PORT = 3000;
app.listen(PORT,() => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

//Test API with postman

//Get all books:
    //GET http://localhost:3000/books

//Get a book  by Id:
    //GET http://localhost:3000/books/1

//Create a book:
    //POST http://localhost:3000/books

    //Content-Type: application/json

    //{
        //"title" : "To Kill a Mockingbird"
        //"author" : "Harper Lee"
    //}


//Update a book:
    //POST http://localhost:3000/books/1

    //Content-Type: application/json

    //{
        //"title" : "1984 - Updated"
        //"author" : "George Orwell"
    //}


//Delete a book:

    //DELETE http://localhost:3000/books/1