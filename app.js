//We require express to start the server
const express = require("express");
//The middleware, which we also require to use
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
const path = require("node:path");

// Require the bookRoutes file to access book routes
const bookRoutes = require("./routes/bookRoutes");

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
app.use(express.static(path.join(__dirname, "public"))); // static stuff like images

// Router handlers with path and function handler FOR ONLY THE home route
app.get("/", (request, response, next) => {
    // response.send("This route points to the Home page");  
    response.status(200).json({
    success: { message: "This route points to the Home page" }
  });
});

// Tell the app to use the routing variable(s)
app.use("/api/books",bookRoutes);

app.listen(PORT, () => {
    console.log(`CodeSquad Comics server listening on port ${PORT}`);
    console.log(`http://localhost:${PORT}/`);
});