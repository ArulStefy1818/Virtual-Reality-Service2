const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

/* =========================
TAB SWITCH
========================= */

function showLogin() {
    loginForm.classList.add("active");
    signupForm.classList.remove("active");

    loginBtn.classList.add("active");
    signupBtn.classList.remove("active");
}

function showSignup() {
    signupForm.classList.add("active");
    loginForm.classList.remove("active");

    signupBtn.classList.add("active");
    loginBtn.classList.remove("active");
}

loginBtn.addEventListener("click", showLogin);
signupBtn.addEventListener("click", showSignup);

document.getElementById("showSignup").addEventListener("click", showSignup);
document.getElementById("showLogin").addEventListener("click", showLogin);

/* =========================
PASSWORD SHOW / HIDE
========================= */

document.querySelectorAll(".toggle-password").forEach(icon => {

    icon.addEventListener("click", () => {

        const input = icon.previousElementSibling;

        if (input.type === "password") {
            input.type = "text";
            icon.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            input.type = "password";
            icon.classList.replace("fa-eye-slash", "fa-eye");
        }

    });

});

/* =========================
CUSTOM DROPDOWN
========================= */

document.querySelectorAll(".custom-dropdown").forEach(dropdown => {

    const selected = dropdown.querySelector(".dropdown-selected");
    const options = dropdown.querySelectorAll(".dropdown-menu li");
    const hiddenInput = dropdown.querySelector("input[type='hidden']");

    selected.addEventListener("click", (e) => {

        e.stopPropagation();

        document.querySelectorAll(".custom-dropdown").forEach(item => {

            if (item !== dropdown) {
                item.classList.remove("active");
            }

        });

        dropdown.classList.toggle("active");

    });

    options.forEach(option => {

        option.addEventListener("click", () => {

            selected.innerHTML =
                option.textContent +
                ' <i class="fas fa-chevron-down"></i>';

            hiddenInput.value = option.dataset.value;

            dropdown.classList.remove("active");

        });

    });

});

/* Close Dropdown When Click Outside */

document.addEventListener("click", () => {

    document.querySelectorAll(".custom-dropdown").forEach(dropdown => {
        dropdown.classList.remove("active");
    });

});

/* =========================
VALIDATION FUNCTIONS
========================= */

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidName(name) {
    return /^[A-Za-z ]+$/.test(name);
}

/* =========================
LOGIN FORM
========================= */

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const role = document.getElementById("loginRole").value;

    const email =
        loginForm.querySelector('input[type="email"]').value.trim();

    const password =
        document.getElementById("loginPass").value.trim();

    if (role === "") {
        alert("Please select role");
        return;
    }

    if (email === "") {
        alert("Please enter email");
        return;
    }

    if (!isValidEmail(email)) {
        alert("Please enter a valid email address");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userRole", role);

    if (role === "admin") {
        window.location.href = "admin.html";
    } else if (role === "customer") {
        window.location.href = "customer.html";
    }

});

/* =========================
SIGNUP FORM
========================= */

signupForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name =
        signupForm.querySelector('input[type="text"]').value.trim();

    const role =
        document.getElementById("signupRole").value;

    const email =
        signupForm.querySelector('input[type="email"]').value.trim();

    const password =
        document.getElementById("signupPass").value.trim();

    const confirmPassword =
        document.getElementById("confirmPass").value.trim();

    if (name === "") {
        alert("Please enter full name");
        return;
    }

    if (!isValidName(name)) {
        alert("Name should contain only alphabets");
        return;
    }

    if (role === "") {
        alert("Please select role");
        return;
    }

    if (email === "") {
        alert("Please enter email");
        return;
    }

    if (!isValidEmail(email)) {
        alert("Please enter a valid email address");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    alert("Account Created Successfully!");

    signupForm.reset();

    document.querySelectorAll("#signupForm .dropdown-selected").forEach(item => {
        item.innerHTML = 'Select Role <i class="fas fa-chevron-down"></i>';
    });

    document.getElementById("signupRole").value = "";

    showLogin();

});

/* =========================
RESPONSIVE SUPPORT
========================= */

window.addEventListener("resize", () => {

    document.querySelectorAll(".custom-dropdown").forEach(dropdown => {
        dropdown.classList.remove("active");
    });

});

/* =========================
AUTO FOCUS EMAIL AFTER SIGNUP
========================= */

window.addEventListener("load", () => {

    const loginEmail =
        loginForm.querySelector('input[type="email"]');

    if (loginEmail) {
        loginEmail.focus();
    }

});