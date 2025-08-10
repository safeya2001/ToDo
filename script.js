const input = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const completedList = document.getElementById('completed-list');

input.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const text = input.value.trim();
    if (text) {
      addTask(text);
      input.value = '';
    }
  }
});

function addTask(text, completed = false) {
  const container = completed ? completedList : taskList;

  const taskDiv = document.createElement('div');
  taskDiv.className = 'task';

  const left = document.createElement('div');
  left.style.display = 'flex';
  left.style.alignItems = 'center';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = completed;
  checkbox.addEventListener('change', () => {
    taskDiv.remove();
    addTask(text, checkbox.checked);
  });

  const label = document.createElement('span');
  label.textContent = text;

  left.appendChild(checkbox);
  left.appendChild(label);

  const optionsBtn = document.createElement('button');
  optionsBtn.className = 'options-btn';
  optionsBtn.textContent = '⋮';
  optionsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeAllMenus();
    menu.style.display = 'block';
  });

  const menu = document.createElement('div');
  menu.className = 'task-menu';
  menu.innerHTML = `
    <ul>
      <li>📌 Pin</li>
      <li>📄 Duplicate</li>
      <li>🗑️ Delete</li>
    </ul>
  `;

  const [pin, duplicate, del] = menu.querySelectorAll('li');

  pin.addEventListener('click', () => {
    taskDiv.classList.toggle('pinned');
    container.prepend(taskDiv);
    menu.style.display = 'none';
  });

  duplicate.addEventListener('click', () => {
    addTask(text, completed);
    menu.style.display = 'none';
  });

  del.addEventListener('click', () => {
    taskDiv.remove();
  });

  taskDiv.appendChild(left);
  taskDiv.appendChild(optionsBtn);
  taskDiv.appendChild(menu);
  container.appendChild(taskDiv);
}


function toggleTask(checkbox) {
  const task = checkbox.closest('.task');
  const text = task.querySelector('span').textContent;
  task.remove();
  addTask(text, checkbox.checked);
}

function toggleMenu(button) {
  closeAllMenus();
  const menu = button.nextElementSibling;
  menu.style.display = 'block';
}

function pinTask(item) {
  const task = item.closest('.task');
  const parent = task.parentElement;
  task.classList.toggle('pinned');
  parent.prepend(task);
  closeAllMenus();
}

function duplicateTask(item) {
  const task = item.closest('.task');
  const text = task.querySelector('span').textContent;
  const isCompleted = task.parentElement.id === 'completed-list';
  addTask(text, isCompleted);
  closeAllMenus();
}

function deleteTask(item) {
  const task = item.closest('.task');
  task.remove();
}

function closeAllMenus() {
  document.querySelectorAll('.task-menu').forEach(menu => {
    menu.style.display = 'none';
  });
}

window.addEventListener('click', closeAllMenus);
