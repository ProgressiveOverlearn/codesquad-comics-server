const express = require("express");
const router = express.Router();

// Router handlers with path and function handler
router.get("/", (request, response, next) => {
    // response.send("This will send all of the book data");
    response.status(200).json({
    success: { message: "This will send all of the book data" }
  });
});

router.get("/:id", (request, response, next) => {
    // response.send("This will send a single book by its id");
    response.status(200).json({
    success: { message: "This will send a single book by its id" }
  });
});

router.post("/create/new", (request, response, next) => {
    // response.send("This will create a new book");
    response.status(200).json({
    success: { message: "This will create a new book" }
  });
});

router.put("/edit/:id", (request, response, next) => {
    // response.send("This will update a book by its id");
    response.status(200).json({
    success: { message: "This will update a book by its id" }
  });
});

router.delete("/delete/:id", (request, response, next) => {
    // response.send("This will delete a book by its id");
    response.status(200).json({
    success: { message: "This will delete a book by its id" }
  });
});

module.exports = router;