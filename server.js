const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const taskFile = path.join(__dirname, 'tasks.json');

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Get existing tasks
const getTasks = () => {
  if (!fs.existsSync(taskFile)) return [];
  return JSON.parse(fs.readFileSync(taskFile));
};

// Save tasks
const saveTasks = (tasks) => {
  fs.writeFileSync(taskFile, JSON.stringify(tasks, null, 2));
};

// Routes
app.get('/api/tasks', (req, res) => {
  res.json(getTasks());
});

app.post('/api/tasks', (req, res) => {
  const { task } = req.body;
  if (!task) return res.status(400).json({ error: 'Task is required' });

  const tasks = getTasks();
  const newTask = { id: Date.now(), task, done: false };
  tasks.push(newTask);
  saveTasks(tasks);
  res.status(201).json(newTask);
});

app.delete('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const tasks = getTasks();
  const updated = tasks.filter(t => t.id !== id);
  saveTasks(updated);
  res.json({ success: true });
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
