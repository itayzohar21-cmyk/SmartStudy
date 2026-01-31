let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    const subjectInput = document.getElementById("subject");
    const taskInput = document.getElementById("task");

    if (!subjectInput || !taskInput) {
        alert("שגיאה: לא נמצאו שדות הקלט.");
        return;
    }

    const subject = subjectInput.value.trim();
    const task = taskInput.value.trim();

    if (!subject || !task) {
        alert("אנא מלא את כל השדות!");
        return;
    }

    tasks.push({
        subject: subject,
        task: task,
        completed: false
    });

    saveTasks();
    updateTaskList();

    subjectInput.value = "";
    taskInput.value = "";
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    updateTaskList();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    updateTaskList();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskList() {
    const list = document.getElementById("task-list");
    const counter = document.getElementById("task-counter");

    if (!list) {
        console.error("לא נמצא האלמנט task-list");
        return;
    }

    list.innerHTML = "";

    tasks.forEach((t, index) => {
        const li = document.createElement("li");

        const text = document.createElement("span");
        text.textContent = ` ${t.subject}: ${t.task}`;
        text.style.textDecoration = t.completed ? "line-through" : "none";
        text.style.opacity = t.completed ? "0.6" : "1";

        const actions = document.createElement("div");
        actions.style.display = "flex";
        actions.style.gap = "6px"; // רווח קטן ביניהם

        const completeBtn = document.createElement("button");
        completeBtn.textContent = t.completed ? "בוטל" : "סיימתי";
        completeBtn.title = "סמן כהושלם";
        completeBtn.type = "button";
        completeBtn.onclick = function () {
            toggleTask(index);
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";
        deleteBtn.title = "מחק משימה";
        deleteBtn.type = "button";
        deleteBtn.onclick = function () {
            deleteTask(index);
        };

        actions.appendChild(completeBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(text);
        li.appendChild(actions);
        list.appendChild(li);
    });

    if (counter) {
        counter.textContent = `יש לך ${tasks.length} משימות`;
    }
}

document.addEventListener("DOMContentLoaded", updateTaskList);
