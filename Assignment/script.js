// DOM Elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const totalTasksEl = document.getElementById('totalTasks');
const activeTasksEl = document.getElementById('activeTasks');
const completedTasksEl = document.getElementById('completedTasks');
const filterButtons = document.querySelectorAll('.filter-btn');

// Task array to store all tasks
let tasks = [];
let currentFilter = 'all';

// Event Listener: Add task on button click
addTaskBtn.addEventListener('click', addTask);

// Event Listener: Add task on Enter key press
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Event Listener: Input field changes (real-time feedback)
taskInput.addEventListener('input', (e) => {
    if (e.target.value.length > 0) {
        addTaskBtn.style.opacity = '1';
    } else {
        addTaskBtn.style.opacity = '0.7';
    }
});

// Event Listeners: Filter buttons
filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Remove active class from all buttons
        filterButtons.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        e.target.classList.add('active');
        // Update current filter
        currentFilter = e.target.dataset.filter;
        // Re-render tasks with new filter
        renderTasks();
    });
});

// Function: Add new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    // Validate input
    if (taskText === '') {
        // Shake animation for empty input
        taskInput.style.animation = 'shake 0.3s';
        setTimeout(() => {
            taskInput.style.animation = '';
        }, 300);
        return;
    }

    // Create new task object
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date()
    };

    // Add task to array
    tasks.push(task);
    
    // Clear input and focus
    taskInput.value = '';
    taskInput.focus();
    
    // Update UI
    renderTasks();
    updateStats();
    
    // Success feedback
    showNotification('Task added successfully! 🎉');
}

// Function: Toggle task completion
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        renderTasks();
        updateStats();
    }
}

// Function: Delete task
function deleteTask(id) {
    // Confirm before deleting
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(t => t.id !== id);
        renderTasks();
        updateStats();
        showNotification('Task deleted! 🗑️');
    }
}

// Function: Render tasks based on current filter
function renderTasks() {
    let filteredTasks = tasks;

    // Apply filter
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    }

    // Show empty state if no tasks
    if (filteredTasks.length === 0) {
        const emptyMessage = currentFilter === 'all' 
            ? 'No tasks yet. Add one to get started!' 
            : currentFilter === 'active' 
            ? 'No active tasks!' 
            : 'No completed tasks yet!';
            
        taskList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <p>${emptyMessage}</p>
            </div>
        `;
        return;
    }

    // Render tasks
    taskList.innerHTML = filteredTasks.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
            <div class="task-content">
                <span class="task-text">${escapeHtml(task.text)}</span>
            </div>
            <div class="task-actions">
                <button class="btn-small" onclick="toggleTask(${task.id})">
                    ${task.completed ? '↩️ Undo' : '✓ Done'}
                </button>
                <button class="btn-small btn-delete" onclick="deleteTask(${task.id})">
                    🗑️
                </button>
            </div>
        </div>
    `).join('');
}

// Function: Update statistics
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;

    totalTasksEl.textContent = total;
    activeTasksEl.textContent = active;
    completedTasksEl.textContent = completed;
}

// Function: Show notification
function showNotification(message) {
    console.log(`✨ ${message}`);
    // You can enhance this with toast notifications or alerts
}

// Function: Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize app
updateStats();
renderTasks();