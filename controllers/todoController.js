const Todo = require("../models/todoModel");

// Create
exports.createTodo = async (req, res) => {
  const todo = await Todo.create(req.body);
  res.json(todo);
};

// Read All
exports.getTodos = async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
};

// Update
exports.updateTodo = async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(todo);
};

// Delete
exports.deleteTodo = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
};
