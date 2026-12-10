
const form = document.getElementById("todoForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.getElementById("taskList");
const errorText = document.querySelector("#errorText");
const addTaskButton = document.getElementById("addTaskButton");
const taskCount = document.querySelector("#taskCount");

function updateTaskCount() {
    const taskItems = document.querySelectorAll("#taskList li");
    const count = taskItems.length;
    taskCount.textContent = `${count} ${count === 1 ? "task" : "tasks"}`;
}

function createTaskText(text) {
    const span = document.createElement("span");
    span.textContent = text;
    span.style.color = "blue";

    span.addEventListener("click", function() {
        const isDone = span.classList.toggle("done");
        span.style.color = isDone ? "green" : "blue";
    });

    return span;
}

function handleAddTask(event) {
    event.preventDefault();

    const taskValue = taskInput.value.trim();

    if (taskValue.length < 3) {
        errorText.textContent = "Task must be at least 3 characters!";
        return;
    }

    errorText.textContent = "";

    const li = document.createElement("li");
    let taskText = createTaskText(taskValue);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.type = "button";
    deleteBtn.classList.add("deleteBtn");
    deleteBtn.addEventListener("click", function() {
        taskList.removeChild(li);
        updateTaskCount();
    });

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.type = "button";
    editBtn.classList.add("editBtn");
    editBtn.addEventListener("click", function() {
        const editedValue = window.prompt("Edit task:", taskText.textContent);
        if (editedValue === null) {
            return;
        }

        const updatedText = editedValue.trim();
        if (updatedText.length < 3) {
            errorText.textContent = "Task must be at least 3 characters!";
            return;
        }

        errorText.textContent = "";
        const editedTask = createTaskText(updatedText);
        if (taskText.classList.contains("done")) {
            editedTask.classList.add("done");
            editedTask.style.color = "green";
        }
        li.replaceChild(editedTask, taskText);
        taskText = editedTask;
    });

    li.appendChild(taskText);
    li.appendChild(deleteBtn);
    li.appendChild(editBtn);
    taskList.appendChild(li);
    taskInput.value = "";
    taskInput.focus();
    updateTaskCount();
}

form.addEventListener("submit", handleAddTask);
addTaskButton.addEventListener("click", handleAddTask);
