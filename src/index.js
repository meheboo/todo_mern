
// const express = require("express");
// const app = express();

// app.use(express.json()); // ✅ needed to parse JSON

// let intern = [];

// app.post("/todo", (req, res) => {
//   const { title } = req.body;

//   if (!title) {
//     return res.status(400).send("Title is required");
//   }

//   const newTodo = { id: intern.length + 1, title };
//   intern.push(newTodo);
//   res.status(201).send(intern);
// });

// app.get("/todos", (req, res) => {
//   res.send(intern);
// });
// app.put("/todo/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   const { title } = req.body;

//   const todo = todos.find((t) => t.id === id);
//   if (!todo) return res.status(404).send("Todo not found");

//   todo.title = title; // update title
//   res.send(todo);
// });

// app.delete("/todo/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   const index = intern.findIndex((item) => item.id === id);
//   if (index === -1) return res.status(404).send("Todo not found");
//   intern.splice(index, 1);
//   res.send("Deleted successfully");
// });

// app.listen(5000, () => console.log("Server running on port 5000"));


const express = require("express");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const todoRoutes = require("./routes/todoRoutes");

const app = express();
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api", todoRoutes);

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
