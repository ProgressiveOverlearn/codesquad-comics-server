//We require express to start the server
const express = require("express");
//The middleware, which we also require to use
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
const path = require("node:path");

//Start the app
const app = express();
//We must also get a port for the localhost
const PORT = 8080;

// Be able to use the middleware
app.use(helmet());
app.use(morgan("dev"));
app.use(cors());

// Express middleware for translations
app.use(express.json()); // for json
app.use(express.urlencoded({ extended: true })); // for forms
app.use(express.static(path.join(__dirname + "/public"))); // static stuff like images

// Router handlers with path and function handler
app.get("/", (request, response, next) => {
    // response.send("This route points to the Home page");  
    response.status(200).json({
    success: { message: "This route points to the Home page" }
  });
});

app.get("/api/books", (request, response, next) => {
    // response.send("This will send all of the book data");
    response.status(200).json({
    success: { message: "This will send all of the book data" }
  });
});

app.get("/api/books/:id", (request, response, next) => {
    // response.send("This will send a single book by its id");
    response.status(200).json({
    success: { message: "This will send a single book by its id" }
  });
});

app.get("/api/books/create/new", (request, response, next) => {
    // response.send("This will create a new book");
    response.status(200).json({
    success: { message: "This will create a new book" }
  });
});

app.get("/api/books/update/:id", (request, response, next) => {
    // response.send("This will update a book by its id");
    response.status(200).json({
    success: { message: "This will update a book by its id" }
  });
});

app.get("/api/books/delete/:id", (request, response, next) => {
    // response.send("This will delete a book by its id");
    response.status(200).json({
    success: { message: "This will delete a book by its id" }
  });
});

app.listen(PORT, () => {
    console.log(`CodeSquad Comics server listening on port ${PORT}`);
    console.log(`http://localhost:${PORT}/`);
});