// 🔹 Show/Hide Content
function toggleContent() {
    let text = document.getElementById("hiddenText");
    if (text.style.display === "none") {
        text.style.display = "block";
    } else {
        text.style.display = "none";
    }
}

// 🔹 Image Slider
let images = ["images/img1.jpg", "images/img2.jpg", "images/img3.jpg",  "images/img4.jpg"];
let index = 0;

function showImage() {
    document.getElementById("sliderImage").src = images[index];
}

function nextImage() {
    index = (index + 1) % images.length;
    showImage();
}

function prevImage() {
    index = (index - 1 + images.length) % images.length;
    showImage();
}

// 🔹 To-Do List
function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value;

    if (taskText === "") return;

    let li = document.createElement("li");
    li.textContent = taskText;

    // Remove task on click
    li.onclick = function () {
        this.remove();
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

// 🔹 Form Validation
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill all fields!");
        return false;
    }

    if (!email.includes("@")) {
        alert("Invalid email!");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}

// 🔹 Dark/Light Mode
function toggleMode() {
    document.body.classList.toggle("dark-mode");
}