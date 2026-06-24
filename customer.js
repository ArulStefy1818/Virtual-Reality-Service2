 document.addEventListener("DOMContentLoaded", () => {

    const email = localStorage.getItem("userEmail");

    if(email){
        document.getElementById("userEmail").textContent = email;
    }else{
        document.getElementById("userEmail").textContent = "Guest User";
    }

});

// Display Email from LocalStorage

document.addEventListener("DOMContentLoaded", () => {

    const userEmail = localStorage.getItem("userEmail");

    if(userEmail){
        document.getElementById("userEmail").textContent = userEmail;

        const emailField = document.getElementById("emailField");
        if(emailField){
            emailField.value = userEmail;
        }
    }

    // Profile Form Validation

    const profileForm = document.querySelectorAll(".settings-form")[0];

    if(profileForm){

        profileForm.addEventListener("submit", function(e){

            e.preventDefault();

            const name =
                profileForm.querySelector('input[type="text"]').value.trim();

            const email =
                profileForm.querySelector('input[type="email"]').value.trim();

            const phone =
                profileForm.querySelector('input[type="tel"]').value.trim();

            const nameRegex = /^[A-Za-z ]+$/;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phoneRegex = /^[0-9]{10}$/;

            if(name === "" || email === "" || phone === ""){
                alert("Please fill all fields.");
                return;
            }

            if(!nameRegex.test(name)){
                alert("Name should contain only alphabets.");
                return;
            }

            if(!emailRegex.test(email)){
                alert("Enter a valid email address.");
                return;
            }

            if(!phoneRegex.test(phone)){
                alert("Phone number must be exactly 10 digits.");
                return;
            }

            alert("Profile updated successfully!");

            profileForm.reset();

        });

    }

    // Password Form Validation

    const passwordForm = document.querySelectorAll(".settings-form")[1];

    if(passwordForm){

        passwordForm.addEventListener("submit", function(e){

            e.preventDefault();

            const currentPassword =
                passwordForm.querySelectorAll('input[type="password"]')[0].value.trim();

            const newPassword =
                passwordForm.querySelectorAll('input[type="password"]')[1].value.trim();

            const confirmPassword =
                passwordForm.querySelectorAll('input[type="password"]')[2].value.trim();

            if(
                currentPassword === "" ||
                newPassword === "" ||
                confirmPassword === ""
            ){
                alert("Please fill all password fields.");
                return;
            }

            if(newPassword.length < 6){
                alert("Password must be at least 6 characters.");
                return;
            }

            if(newPassword !== confirmPassword){
                alert("Passwords do not match.");
                return;
            }

            alert("Password updated successfully!");

            passwordForm.reset();

        });

    }

});