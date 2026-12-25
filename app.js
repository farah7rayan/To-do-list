// تحديد عناصر الصفحة
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const remainingCount = document.getElementById("remainingCount");
const deleteCompleted = document.getElementById("deleteCompleted");

let tasks = [];

let currentFilter = "all";

// إضافة مهمة جديدة
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("يرجى كتابة المهمة أولاً!");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    renderTasks();
}

// عرض المهام
function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;

    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "حذف";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id);
        });

        const actions = document.createElement("div");
        actions.className = "task-actions";

        actions.appendChild(deleteBtn);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);

    });

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    const remaining = tasks.filter(task => !task.completed).length;

    remainingCount.textContent = remaining;

}

// تحديد المهمة كمكتملة
function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;

    });

    renderTasks();
}

// حذف مهمة
function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    renderTasks();
}

// حذف جميع المهام المكتملة
deleteCompleted.addEventListener("click", () => {

    tasks = tasks.filter(task => !task.completed);

    renderTasks();

});

// أزرار التصفية
document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        document.querySelectorAll(".filter").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();

    });

});

// حدث زر الإضافة
addBtn.addEventListener("click", addTask);

// إضافة المهمة عند الضغط على Enter
taskInput.addEventListener("keypress", event => {

    if (event.key === "Enter") {
        addTask();
    }

});

// عرض الصفحة أول مرة
renderTasks();