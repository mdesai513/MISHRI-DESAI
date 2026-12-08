
/* ==========================
   DARK AND LIGHT MODE
========================== */

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("eleganceTheme", isDark ? "dark" : "light");

    updateThemeButton();
}

function updateThemeButton() {
    const button = document.getElementById("themeBtn");

    if (!button) return;

    const isDark = document.body.classList.contains("dark-mode");

    button.innerHTML = isDark ? "☀️ Light" : "🌙 Dark";
}

function loadTheme() {
    const savedTheme = localStorage.getItem("eleganceTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    updateThemeButton();
}

loadTheme();


/* ==========================
   MOBILE NAVIGATION MENU
========================== */

function toggleMenu() {
    const nav = document.querySelector("nav");

    nav.classList.toggle("active");
}


/* ==========================
   EMAIL VALIDATION
========================== */

function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    return pattern.test(email);
}


/* ==========================
   ERROR MESSAGE FUNCTION
========================== */

function showError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);

    error.textContent = message;
    input.classList.add("input-error");
    input.classList.remove("input-success");
}

function clearError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);

    error.textContent = "";
    input.classList.remove("input-error");
    input.classList.add("input-success");
}


/* ==========================
   ADD TO CART
========================== */

function addToCart(productName) {
    let cart = JSON.parse(
        localStorage.getItem("eleganceCart")
    ) || [];

    cart.push(productName);

    localStorage.setItem(
        "eleganceCart",
        JSON.stringify(cart)
    );

    alert(productName + " added to cart successfully!");
}


/* ==========================
   REGISTER USER
========================== */

function registerUser(event) {
    event.preventDefault();

    let valid = true;

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const phone = document.getElementById("regPhone").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    // NAME VALIDATION
    if (name.length < 3) {
        showError("regName", "nameError", "Please enter a valid name (minimum 3 characters).");
        valid = false;
    } else {
        clearError("regName", "nameError");
    }

    // EMAIL VALIDATION
    if (!isValidEmail(email)) {
        showError("regEmail", "emailError", "Please enter a valid email address.");
        valid = false;
    } else {
        clearError("regEmail", "emailError");
    }

    // PHONE VALIDATION
    if (!/^[0-9]{10}$/.test(phone)) {
        showError("regPhone", "phoneError", "Enter a valid 10 digit phone number.");
        valid = false;
    } else {
        clearError("regPhone", "phoneError");
    }

    // PASSWORD VALIDATION
    if (password.length < 6) {
        showError("regPassword", "passwordError", "Password must contain at least 6 characters.");
        valid = false;
    } else {
        clearError("regPassword", "passwordError");
    }

    // CONFIRM PASSWORD
    if (password !== confirm || confirm === "") {
        showError("confirmPassword", "confirmError", "Passwords do not match!");
        valid = false;
    } else {
        clearError("confirmPassword", "confirmError");
    }

    if (!valid) return;

    // CHECK EXISTING EMAIL
    let users = JSON.parse(
        localStorage.getItem("eleganceUsers")
    ) || [];

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        showError("regEmail", "emailError", "This email is already registered!");
        return;
    }

    // SAVE USER
    users.push({
        name: name,
        email: email,
        phone: phone,
        password: password
    });

    localStorage.setItem(
        "eleganceUsers",
        JSON.stringify(users)
    );

    alert("Registration Successful! Welcome to ÉLÉGANCE.");

    window.location.href = "login.html";
}


/* ==========================
   LOGIN USER
========================== */

function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    let valid = true;

    // EMAIL CHECK
    if (!isValidEmail(email)) {
        showError("loginEmail", "loginEmailError", "Please enter a valid email address.");
        valid = false;
    } else {
        clearError("loginEmail", "loginEmailError");
    }

    // PASSWORD CHECK
    if (password.length === 0) {
        showError("loginPassword", "loginPasswordError", "Please enter your password.");
        valid = false;
    } else {
        clearError("loginPassword", "loginPasswordError");
    }

    if (!valid) return;

    let users = JSON.parse(
        localStorage.getItem("eleganceUsers")
    ) || [];

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (user) {
        localStorage.setItem("eleganceLoggedIn", user.email);

        alert("Welcome " + user.name + "! Login Successful.");

        window.location.href = "index.html";

    } else {

        showError(
            "loginEmail",
            "loginEmailError",
            "Incorrect email or password. Please try again."
        );

        document.getElementById("loginPassword").classList.add("input-error");

    }
}


/* ==========================
   CONTACT FORM
========================== */

function contactUser(event) {
    event.preventDefault();

    const form = event.target;
    const emailInput = form.querySelector('input[type="email"]');
    const emailError = document.getElementById("contactEmailError");

    if (!isValidEmail(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        emailInput.classList.add("input-error");
        return;
    }

    emailError.textContent = "";
    emailInput.classList.remove("input-error");

    alert("Thank you! Your message has been submitted.");

    form.reset();
}
