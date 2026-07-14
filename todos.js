const express = require("express");
const router = express.Router();
const Todo = require("../models/Todo");

// GET - Show All Todos
router.get("/", async (req, res) => {
    try {
        const todos = await Todo.find();
        res.render("index", { todos });
    } catch (err) {
        console.log(err);
    }
});

// GET - New Todo Form
router.get("/new", (req, res) => {
    res.render("new");
});

// POST - Create Todo
router.post("/", async (req, res) => {
    try {
        await Todo.create(req.body);
        res.redirect("/todos");
    } catch (err) {
        console.log(err);
    }
});

// GET - Show Single Todo
router.get("/:id", async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        res.render("show", { todo });
    } catch (err) {
        console.log(err);
    }
});

// GET - Edit Form
router.get("/:id/edit", async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        res.render("edit", { todo });
    } catch (err) {
        console.log(err);
    }
});

// PUT - Update Todo
router.put("/:id", async (req, res) => {
    try {
        await Todo.findByIdAndUpdate(req.params.id, req.body);
        res.redirect("/todos");
    } catch (err) {
        console.log(err);
    }
});
// PATCH - Toggle Status
router.patch("/:id/toggle", async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);

        todo.status =
            todo.status === "Pending"
                ? "Completed"
                : "Pending";

        await todo.save();

        res.redirect("/todos");
    } catch (err) {
        console.log(err);
    }
});

// DELETE - Delete Todo
router.delete("/:id", async (req, res) => {
    try {
        await Todo.findByIdAndDelete(req.params.id);
        res.redirect("/todos");
    } catch (err) {
        console.log(err);
    }
});

module.exports = router;