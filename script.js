const API = "http://localhost:8080/tasks";

window.onload = function () {
    loadTasks();
};

// Save or Update Task
function saveTask() {

    const id = document.getElementById("taskId").value;
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    const status = document.getElementById("status").value;

    // Validation
    if (title === "") {
        alert("Please enter Task Title");
        return;
    }

    if (description === "") {
        alert("Please enter Task Description");
        return;
    }

    const task = {
        title: title,
        description: description,
        status: status
    };

    // Add Task
    if (id === "") {

        fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(task)
        })
        .then(response => response.json())
        .then(() => {
            alert("Task Added Successfully");
            clearForm();
            loadTasks();
        })
        .catch(error => console.error(error));

    }
    // Update Task
    else {

        fetch(API + "/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(task)
        })
        .then(response => response.json())
        .then(() => {
            alert("Task Updated Successfully");
            clearForm();
            loadTasks();
        })
        .catch(error => console.error(error));

    }
}

// Load All Tasks
function loadTasks() {

    fetch(API)
        .then(response => response.json())
        .then(data => displayTasks(data))
        .catch(error => console.error(error));

}

// Display Tasks
function displayTasks(tasks) {

    const table = document.getElementById("taskTable");
    table.innerHTML = "";

    if (tasks.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="5">No Tasks Found</td>
            </tr>
        `;
        return;
    }

    tasks.forEach((task, index) => {

        table.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${task.title}</td>
            <td>${task.description}</td>
            <td>${task.status}</td>
            <td>
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </td>
        </tr>
        `;

    });

}

// Edit Task
function editTask(id) {

    fetch(API + "/" + id)
        .then(response => response.json())
        .then(task => {

            document.getElementById("taskId").value = task.id;
            document.getElementById("title").value = task.title;
            document.getElementById("description").value = task.description;
            document.getElementById("status").value = task.status;

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        })
        .catch(error => console.error(error));

}

// Delete Task
function deleteTask(id) {

    if (confirm("Are you sure you want to delete this task?")) {

        fetch(API + "/" + id, {
            method: "DELETE"
        })
        .then(() => {
            alert("Task Deleted Successfully");
            loadTasks();
        })
        .catch(error => console.error(error));

    }

}

// Filter Tasks
function filterTasks() {

    const status = document.getElementById("filterStatus").value;

    if (status === "All") {
        loadTasks();
        return;
    }

    fetch(API + "/status/" + encodeURIComponent(status))
        .then(response => response.json())
        .then(data => displayTasks(data))
        .catch(error => console.error(error));

}

// Clear Form
function clearForm() {

    document.getElementById("taskId").value = "";
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("status").value = "Pending";

}
