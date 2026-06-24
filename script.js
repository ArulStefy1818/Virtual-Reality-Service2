document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // Empty Validation
        if (name === "" || email === "" || subject === "" || message === "") {
            alert("Please fill all fields.");
            return;
        }

        // Name Validation (Only Alphabets)
        const namePattern = /^[A-Za-z\s]+$/;

        if (!namePattern.test(name)) {
            alert("Name should contain only alphabets.");
            return;
        }

        // Email Validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Subject Validation (Only Alphabets)
        const subjectPattern = /^[A-Za-z\s]+$/;

        if (!subjectPattern.test(subject)) {
            alert("Subject should contain only alphabets.");
            return;
        }

        if (subject.length < 3) {
            alert("Subject must contain at least 3 characters.");
            return;
        }

        // Message Validation
        if (message.length < 10) {
            alert("Message must contain at least 10 characters.");
            return;
        }

        // Success
        alert("Message Sent Successfully!");

        // Clear Form
        contactForm.reset();

        // Redirect to 404 Page
        setTimeout(function () {
            window.location.href = "404.html";
        }, 1000);

    });

});