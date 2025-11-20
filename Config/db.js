const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/todo_api");
    console.log("MongoDB connected");
  } catch (error) {
    console.log("DB error:", error);
  }
};

module.exports = connectDB;
