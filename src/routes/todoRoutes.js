const express = require("express");
const router = express.Router();
const {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
} = require("../controllers/todoController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

router.post("/todo",authenticate, createTodo);
router.get("/todos", authenticate, getTodos);
router.put("/todo/:id", authenticate,updateTodo);
router.delete("/todo/:id", authenticate, authorize("admin"), deleteTodo);

module.exports = router;
