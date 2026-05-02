const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const dateDisplay = document.getElementById('date-display');


document.addEventListener('DOMContentLoaded', () => {
    updatePlaceholder();
    loadTasks();
});


dateDisplay.innerText = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', month: 'short', day: 'numeric' 
});


function renderTask(text, isCompleted) {
    const li = document.createElement('li');
    li.className = `todo-item ${isCompleted ? 'completed' : ''}`;

    li.innerHTML = `
        <span class="todo-text">${text}</span>
        <button class="action-btn done-btn" title="Complete">✓</button>
        <button class="action-btn delete-btn" title="Delete">✕</button>
    `;

   
    li.querySelector('.done-btn').onclick = () => {
        li.classList.toggle('completed');
        saveAllTasks();
    };

   
li.querySelector('.delete-btn').onclick = () => {
    li.style.transform = "translateY(20px) scale(0.8)"; 
    li.style.opacity = "0";
    setTimeout(() => {
        li.remove();
        saveAllTasks();
    }, 300);
};

    todoList.appendChild(li);
}


function addTask() {
    const text = input.value.trim();
    if (text) {
        renderTask(text, false);
        saveAllTasks(); 
        input.value = "";
    }
}


function saveAllTasks() {
    const tasks = [];
    document.querySelectorAll('.todo-item').forEach(li => {
        tasks.push({
            text: li.querySelector('.todo-text').innerText,
            completed: li.classList.contains('completed')
        });
    });
    localStorage.setItem('aesthetic_tasks', JSON.stringify(tasks));
}


function loadTasks() {
    const saved = JSON.parse(localStorage.getItem('aesthetic_tasks')) || [];
    todoList.innerHTML = ''; 
    saved.forEach(task => renderTask(task.text, task.completed));
}


function updatePlaceholder() {
    if (window.innerWidth < 480) {
        input.placeholder = "Add task...";
    } else {
        input.placeholder = "What's on your mind?";
    }
}

window.addEventListener('resize', updatePlaceholder);
addBtn.onclick = addTask;
input.onkeypress = (e) => { if (e.key === 'Enter') addTask(); };


