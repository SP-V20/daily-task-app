const form = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Load tasks
const loadTasks = async () => {
  const res = await fetch('/api/tasks');
  const tasks = await res.json();
  taskList.innerHTML = tasks.map(t =>
    `<li><span>${t.task}</span> 
      <button class="delete-btn" onclick="deleteTask(${t.id})">Delete</button>
     </li>`
  ).join('');
};

// Add task
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const task = taskInput.value.trim();
  if (!task) return;

  await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ task })
  });

  taskInput.value = '';
  loadTasks();
});

// Delete task
const deleteTask = async (id) => {
  await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
  loadTasks();
};

loadTasks();
