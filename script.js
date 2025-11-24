const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
let isDark = false;

// Add Task
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText}</span>
        <div class="actions">
            <button class="done-btn" onclick="markDone(this)">✔</button>
            <button class="delete-btn" onclick="deleteTask(this)">✖</button>
        </div>
    `;

    taskList.appendChild(li);
    taskInput.value = "";

    updateCounter();
}

// Mark Done
function markDone(btn) {
    const li = btn.parentElement.parentElement;
    li.classList.toggle("done");
}

// Delete Task WITH ANIMATION
function deleteTask(btn) {
    const li = btn.parentElement.parentElement;

    li.classList.add("delete");

    setTimeout(() => {
        li.remove();
        updateCounter();
    }, 350); // matches CSS animation time
}

// Update task counter
function updateCounter() {
    taskCount.innerText = taskList.children.length;
}

// Dark Mode Toggle
function toggleTheme() {
    document.body.classList.toggle("dark");
    isDark = !isDark;

    const toggleBtn = document.querySelector(".theme-toggle");
    toggleBtn.textContent = isDark ? "☀️" : "🌙";
}
