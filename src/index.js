import express from "express";
import { tasks } from "./data.js";

const app = express();
const PORT = 3000;
app.use(express.json());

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
   res.status 
  }
});

app.listen(PORT, () => {
  console.log(`Server works at port: ${PORT}`);
});
