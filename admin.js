document.addEventListener("DOMContentLoaded", () => {

    const email = localStorage.getItem("userEmail");

    if(email){
        document.getElementById("userEmail").textContent = email;
    }else{
        document.getElementById("userEmail").textContent = "Guest User";
    }

});

document.addEventListener("DOMContentLoaded", () => {
    const viewButtons = document.querySelectorAll(".vr-action");

    viewButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            
            // find the row
            const row = e.target.closest("tr");

            // extract values from table cells
            const id = row.cells[0].innerText;
            const name = row.cells[1].innerText;
            const client = row.cells[2].innerText;
            const status = row.cells[3].innerText;
            const progress = row.cells[4].innerText;

            // display data
            alert(
                `VR PROJECT DETAILS\n\n` +
                `ID: ${id}\n` +
                `Project: ${name}\n` +
                `Client: ${client}\n` +
                `Status: ${status}\n` +
                `Progress: ${progress}`
            );
        });
    });
});

// CLIENT VIEW BUTTON FUNCTIONALITY
document.addEventListener("DOMContentLoaded", () => {
    const viewButtons = document.querySelectorAll(".client-action");

    viewButtons.forEach((btn) => {
        btn.addEventListener("click", function () {

            const row = this.closest("tr");

            const id = row.children[0].textContent;
            const name = row.children[1].textContent;
            const email = row.children[2].textContent;
            const project = row.children[3].textContent;
            const status = row.children[4].textContent;

            alert(
                `CLIENT DETAILS\n\n` +
                `ID: ${id}\n` +
                `Name: ${name}\n` +
                `Email: ${email}\n` +
                `Project Type: ${project}\n` +
                `Status: ${status}`
            );
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const saveBtn = document.querySelector(".settings-btn");

    saveBtn.addEventListener("click", (e) => {
        e.preventDefault();

        const name = document.querySelector('input[placeholder="Enter your name"]');
        const email = document.querySelector('input[type="email"]');
        const phone = document.querySelector('input[placeholder="Enter phone number"]');
        const role = document.querySelector('input[value="Admin"]');

        const nameVal = name.value.trim();
        const emailVal = email.value.trim();
        const phoneVal = phone.value.trim();
        const roleVal = role.value.trim();

        // ===== EMPTY CHECK =====
        if (!nameVal || !emailVal || !phoneVal || !roleVal) {
            alert("⚠️ All fields are required!");
            return;
        }

        // ===== NAME VALIDATION (alphabets only) =====
        const nameRegex = /^[A-Za-z\s]+$/;
        if (!nameRegex.test(nameVal)) {
            alert("❌ Name must contain only alphabets");
            return;
        }

        // ===== EMAIL VALIDATION =====
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailVal)) {
            alert("❌ Enter a valid email address");
            return;
        }

        // ===== PHONE VALIDATION (10 digits) =====
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phoneVal)) {
            alert("❌ Phone number must be exactly 10 digits");
            return;
        }

        // ===== ROLE VALIDATION (alphabets only) =====
        const roleRegex = /^[A-Za-z\s]+$/;
        if (!roleRegex.test(roleVal)) {
            alert("❌ Role must contain only letters");
            return;
        }

        // ===== SUCCESS =====
        alert("✅ Settings saved successfully!");

        // redirect to 404 page
        window.location.href = "404.html";
    });
});