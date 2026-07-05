//Connecting to a Database
//For production-grade application , replace the in-memory database with a real database , such as MongoDB or MySQL

//1.Install Mongoose

//npm install mongoose

//2.Update the API to use MongoDB:
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/books', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to Mongodb'))
    .catch(() => console.error('Could not connect to Mongodb', err));

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true},
    author: { type: String, required: true},
});

const Book = mongoose.model('Book', bookSchema);

//Update routes to use the database

//Get all books
app.get('/books',async (req, res) => {
    const books = await Book.find();
    res.json(books);
});

//Get a book by ID
app.get('/books/:id', async (req, res) => {
    const book  = await Book.findById(req.params.id);
    if (!book) return res.status(404).send('Book not found');
    res.json(book);
});

//Create a new book
app.post('/books', async (req, res) => {
    const book = new Book ({
        title: req.body.title,
        author: req.body.author,
    });
     await books.save();
    res.status(201).json(book);
});

//Update a book by ID
app.put('/books/:id', async (req, res) => {
    const book = await books.findByIdUpdate(req.params.id, req.body, {new:true});
    if(!book) return res.status(404).send('Book not found');
    res.json(book);
});

//Delete a book by ID
app.delete('/books/:id' , async (req,res) => {
    const bookIndex = await books.findByIdAndDelete(req.params.id);
    if(!book) return res.status(404).send('Book not found');
    res.json(book);
});