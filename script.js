const API = "https://todo-backend-8ikx.onrender.com";

const authPage = document.getElementById("authPage");
const dashboardPage = document.getElementById("dashboardPage");

function showAuthPage() {
    authPage.classList.remove("hidden");
    dashboardPage.classList.add("hidden");
}

function showDashboard() {
    authPage.classList.add("hidden");
    dashboardPage.classList.remove("hidden");
}

/* =====================
   AUTH
===================== */

async function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!res.ok) {
        alert(data.error);
        return;
    }

    localStorage.setItem("token", data.token);
    showDashboard();
    getTasks();
}

async function signup() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${API}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    alert(data.message || data.error);
}

/* =====================
   TODO
===================== */

async function createTask() {
    const token = localStorage.getItem("token");

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const priority = document.getElementById("priority").value;

    const res = await fetch(`${API}/createTask`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": token
        },
        body: JSON.stringify({ title, description, priority })
    });

    const data = await res.json();

    if (!res.ok) {
        alert(data.error);
        return;
    }

    title.value = "";
    description.value = "";
    priority.value = "";

    getTasks();
}

async function getTasks() {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API}/getTasks`, {
        headers: { "Authorization": token }
    });

    const tasks = await res.json();
    const list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${task.title}</strong><br>
            ${task.description}<br>
            Priority: ${task.priority}
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;
        list.appendChild(li);
    });
}

async function deleteTask(id) {
    const token = localStorage.getItem("token");

    await fetch(`${API}/deleteTask/${id}`, {
        method: "DELETE",
        headers: { "Authorization": token }
    });

    getTasks();
}

/* =====================
   LOGOUT
===================== */

function logout() {
    localStorage.removeItem("token");
    showAuthPage();
}

/* =====================
   INITIAL LOAD
===================== */

if (localStorage.getItem("token")) {
    showDashboard();
    getTasks();
} else {
    showAuthPage();
}
