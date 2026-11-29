const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get input values
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const course = document.getElementById("course").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Clear previous message
    message.textContent = "";
    message.style.color = "red";

    // Name validation
    if (name.length < 2) {
        message.textContent = "Please enter a valid name.";
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        message.textContent = "Please enter a valid email address.";
        return;
    }

    // Mobile validation
    const mobilePattern = /^[6-9]\d{9}$/;

    if (!mobilePattern.test(mobile)) {
        message.textContent = "Please enter a valid 10-digit mobile number.";
        return;
    }

    // Course validation
    if (course === "") {
        message.textContent = "Please select a course.";
        return;
    }

    // Gender validation
    if (!gender) {
        message.textContent = "Please select your gender.";
        return;
    }

    // Password validation
    if (password.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
        return;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    // Prepare student information
    const studentData = {
        name: name,
        email: email,
        mobile: mobile,
        course: course,
        gender: gender.value
    };

    // Store temporary registration details
    sessionStorage.setItem("studentData", JSON.stringify(studentData));

    // Redirect to success page
    window.location.href = "success.html";

});