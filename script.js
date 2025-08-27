const taskInput = document.getElementById("taskinput");
const addBtn = document.getElementById("atb");
const taskList = document.getElementById("taskList");

// Function to create a new task item
function createTask(taskText) {
    const li = document.createElement("li");
    li.className = "taskItem";

    li.innerHTML = `
        <div class="taskCheck">
            <span class="material-symbols-outlined">check_circle</span>
        </div>
        <span class="taskText">${taskText}</span>
        <div class="taskIcons">
            <span class="material-symbols-outlined editIcon">edit_square</span>
            <span class="material-symbols-outlined deleteIcon">delete</span>
        </div>
    `;

    taskList.appendChild(li);
}

// Add task button
addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText !== "") {
        createTask(taskText);
        taskInput.value = "";
    }
});

// Also allow Enter key to add
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addBtn.click();
});

// ✅ Event delegation for ALL tasks (existing + new)
taskList.addEventListener("click", (e) => {
    const target = e.target;

    // Delete task
    if (target.classList.contains("deleteIcon")) {
        target.closest(".taskItem").remove();
    }

    // Edit task
    if (target.classList.contains("editIcon")) {
        const textSpan = target.closest(".taskItem").querySelector(".taskText");
        let newText = prompt("Edit your task:", textSpan.innerText);
        if (newText !== null && newText.trim() !== "") {
            textSpan.innerText = newText.trim();
        }
    }

    // Toggle complete/incomplete
    if (target.closest(".taskCheck")) {
        const textSpan = target.closest(".taskItem").querySelector(".taskText");
        textSpan.style.textDecoration =
            textSpan.style.textDecoration === "line-through" ? "none" : "line-through";
    }
});
