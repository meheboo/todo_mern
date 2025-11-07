// const pool = require("../db");

// const Todo = {
//   create: async (title, user_id) => {
//     const result = await pool.query(
//       "INSERT INTO todos (title, user_id) VALUES ($1, $2) RETURNING *",
//       [title, user_id]
//     );
//     return result.rows[0];
//   },

//   getAll: async (user_id) => {
//     const result = await pool.query(
//       "SELECT * FROM todos WHERE user_id = $1 ORDER BY id ASC",
//       [user_id]
//     );
//     return result.rows;
//   },

//   update: async (id, title, user_id) => {
//     const result = await pool.query(
//       "UPDATE todos SET title = $1 WHERE id = $2 AND user_id = $3 RETURNING *",
//       [title, id, user_id]
//     );
//     return result.rows[0];
//   },

//   delete: async (id, user_id) => {
//     const result = await pool.query(
//       "DELETE FROM todos WHERE id = $1 AND user_id = $2 RETURNING *",
//       [id, user_id]
//     );
//     return result.rows[0];
//   },
// };

// module.exports = Todo;
