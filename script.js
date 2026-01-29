// Show / Hide Content
function toggleContent() {
    const text = document.getElementById("toggleText");
    text.style.display = text.style.display === "none" ? "block" : "none";
}

// Image Slider
let images = ["Images/img1.jpg", "Images/img2.jpg", "Images/img3.jpg"];
let index = 0;

function nextImage() {
    index = (index + 1) % images.length;
    document.getElementById("slider").src = images[index];
}

function prevImage() {
    index = (index - 1 + images.length) % images.length;
    document.getElementById("slider").src = images[index];
}

// To-Do List
function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    // Validation rules
    if (taskText.length < 3) {
        alert("Task must be at least 3 characters long.");
        return;
    }

    if (!taskText.includes(" ")) {
        alert("Please enter a meaningful task (example: Call mom).");
        return;
    }

    if (!/^[A-Za-z ]+$/.test(taskText)) {
        alert("Task should contain only letters and spaces.");
        return;
    }

    const li = document.createElement("li");
    li.innerText = taskText;

    // Remove task on click
    li.onclick = function () {
        li.remove();
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

// Form Validation (Sample-style)
function validateForm(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    document.getElementById("error").innerText = "";
    document.getElementById("success").innerText = "";

    if (!email.includes("@")) {
        showError("Please enter a valid email address");
        return false;
    }

    if (message.length < 10) {
        showError("Message must be at least 10 characters");
        return false;
    }

    showSuccess("Message sent successfully!");
    return true;
}

function showError(msg) {
    document.getElementById("error").innerText = msg;
}

function showSuccess(msg) {
    document.getElementById("success").innerText = msg;
}

// Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem(
        "darkMode",
        document.body.classList.contains("dark-mode")
    );
}

if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
}