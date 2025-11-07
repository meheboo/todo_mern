const pool = require("../db");



// 🟢 Create Todo with validation and unique name check
exports.createTodo = async (req, res) => {
  try {
    const { title, name, role } = req.body;

    // ✅ Validation
    if (!title || typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({ error: "Title is required and must be a valid string" });
    }
    if (title.length > 100) {
      return res.status(400).json({ error: "Title must be less than 100 characters" });
    }
    if (!name || typeof name !== "string" || name.trim() === "") {
      return res.status(400).json({ error: "Name is required and must be a valid string" });
    }
    if (!role || typeof role !== "string" || role.trim() === "") {
      return res.status(400).json({ error: "Role is required and must be a valid string" });
    }

    // 🔹 Check if name already exists
    const existing = await pool.query("SELECT * FROM todos WHERE name = $1", [name.trim()]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ error: "Name already exists. Please use a different name." });
    }

    const result = await pool.query(
      "INSERT INTO todos (title, name, role) VALUES ($1, $2, $3) RETURNING *",
      [title.trim(), name.trim(), role.trim()]
    );

    res.status(201).json({ message: "Todo created successfully", data: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
};

// 🟡 Get All Todos
exports.getTodos = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM todos ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
};

// 🔵 Update Todo
exports.updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, name, role } = req.body;

    // ✅ Validation
    if (!id || isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    if (!title || typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({ error: "Title is required and must be a valid string" });
    }
    if (!name || typeof name !== "string" || name.trim() === "") {
      return res.status(400).json({ error: "Name is required and must be a valid string" });
    }
    if (!role || typeof role !== "string" || role.trim() === "") {
      return res.status(400).json({ error: "Role is required and must be a valid string" });
    }

    const result = await pool.query(
      "UPDATE todos SET title = $1, name = $2, role = $3 WHERE id = $4 RETURNING *",
      [title.trim(), name.trim(), role.trim(), id]
    );

    if (result.rows.length === 0) return res.status(404).json({ error: "Todo not found" });

    res.json({ message: "Todo updated successfully", data: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
};

// 🔴 Delete Todo
exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Validation
    if (!id || isNaN(id)) return res.status(400).json({ error: "Invalid ID" });

    const result = await pool.query("DELETE FROM todos WHERE id = $1", [id]);

    if (result.rowCount === 0) return res.status(404).json({ error: "Todo not found" });

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
};
