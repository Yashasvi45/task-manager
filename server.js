
const express = require("express");

const app = express();

app.use(express.json());

// Temporary task storage
let tasks = [
    { id: 1, title: "Learn Docker", completed: false },
    { id: 2, title: "Learn Kubernetes", completed: false }
];

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Task Manager API!");
});

// Get all tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// Create a new task
app.post("/tasks", (req, res) => {
    const newTask = {
        id: Date.now(),
        title: req.body.title,
        completed: false
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
