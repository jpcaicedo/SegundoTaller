
const taskInput   = document.getElementById('task-input');
const addTaskBtn  = document.getElementById('add-task-btn');
const taskList    = document.getElementById('task-list');


const STORAGE_KEY = 'tasks';


function saveTasks() {

  const items = taskList.querySelectorAll('.task-item .task-text');
  const tasksArray = [];
  items.forEach(span => tasksArray.push(span.textContent));

  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasksArray));
}


function createTaskElement(taskText) {

  const li = document.createElement('li');
  li.className = 'task-item';


  const textSpan = document.createElement('span');
  textSpan.className = 'task-text';
  textSpan.textContent = taskText;

  
  const delBtn = document.createElement('button');
  delBtn.className = 'delete-btn';
  delBtn.textContent = 'Eliminar';

  
  delBtn.addEventListener('click', () => {
    li.remove();
    saveTasks();
  });

  
  li.appendChild(textSpan);
  li.appendChild(delBtn);
  taskList.appendChild(li);

 
  saveTasks();
}


function handleAddTask() {
  const raw = taskInput.value;
  const value = raw.trim();
  if (!value) return; 
  createTaskElement(value);
  taskInput.value = '';
  taskInput.focus();
}

addTaskBtn.addEventListener('click', handleAddTask);


taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleAddTask();
});


function loadTasks() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return;

  try {
    const tasks = JSON.parse(data);
    if (Array.isArray(tasks)) {
      tasks.forEach(t => createTaskElement(t));
    }
  } catch (err) {
    
    console.warn('No se pudieron cargar tareas guardadas:', err);
    localStorage.removeItem(STORAGE_KEY);
  }
}

loadTasks();
