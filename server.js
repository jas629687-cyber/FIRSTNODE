
const express = require("express");

const app = express();

app.use(express.json());

// Home page
app.get("/", (req, res) => {
    res.send("Welcome to My First Node.js Application!");
});

// About the application
app.get("/about", (req, res) => {
    res.send("This application was built by a Node.js beginner!");
});

// Student information
app.get("/student", (req, res) => {
    res.json({
        name: "Arun",
        course: "Computer Science",
        subject: "Node.js",
        year: 2026
    });
});

// Addition API
app.get("/add", (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    res.json({
        number1: a,
        number2: b,
        result: a + b
    });
});

// Greeting API
app.get("/hello/:name", (req, res) => {
    res.send(`Hello ${req.params.name}! Welcome to Node.js.`);
});

// Start server
app.listen(3000, () => {
    console.log("My first Node.js server is running!");
});
