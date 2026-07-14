const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");

const todoRoutes = require("./routes/todos");

const app = express();

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/todoDB")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

// Middlewares
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));

// Routes
app.use("/todos", todoRoutes);
app.use(methodOverride("_method"));

// Redirect Home
app.get("/", (req, res) => {
    res.redirect("/todos");
});

// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});