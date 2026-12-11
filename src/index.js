import express from "express";
import { tasks } from "./data.js";
// import dotenv from "dotenv"; 
// import mongoose from "mongoose";

const app = express();
const PORT = 3000;
// dotenv.config();
app.use(express.json());

// const uri = process.env.MONGODB_URI;

// if (!uri) throw new Error("MONGODB_URI is not set");

app.get("/", (req, res) => {
  res.json({
    message: "hello world!1",
  });
});

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.get("/tasks/:id", (req, res) => {
  const taksId = parseInt(req.params.id, 10);
  const task = tasks.find((task) => task.id === taksId);
  if (task) {
    res.json(task);
  } else {
    res.status(404).json({ message: "Task not found - nothging to show" });
  }
});

app.post("/tasks", (req, res) => {
  const title = req.body.title;
  console.log(title);
  const newTask = {
    id: tasks.length + 1,
    title,
  };
  tasks.push(newTask);
  res.json(newTask);
});

app.put("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id, 10);
  const taskIndex = tasks.findIndex((task) => task.id === taskId);
  if (taskIndex !== -1) {
    tasks[taskIndex].title = req.body.title;
    res.json(tasks[taskIndex]);
  } else {
    res.status(404).json({ message: "Task not found" });
  }
});


// mongoose.connect(uri)
//   .then(() => {
//     app.listen(PORT, () => console.log(`Server works at port: ${PORT}`));
//   })
//   .catch((error) => {
//     console.error("MongoDB connection failed:", error);
//     process.exitCode = 1;
//   });

app.listen(PORT, () => {
  console.log(`Server works at port: ${PORT}`);
});
