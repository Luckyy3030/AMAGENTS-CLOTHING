document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("orderForm");
    const fields = form.querySelectorAll("input, textarea");

    // Real-time validation
    fields.forEach(field => {
        field.addEventListener("input", () => {
            validateField(field);
        });
    });

    function validateField(field) {
        const error = field.nextElementSibling;
        
        if (field.value.trim() === "") {
            error.textContent = field.name + " is required";
            field.classList.add("error");
            field.classList.remove("valid");
        } else {
            error.textContent = "";
            field.classList.remove("error");
            field.classList.add("valid");
        }
    }

    // Submit event
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let valid = true;

        fields.forEach(field => {
            if (field.value.trim() === "") {
                validateField(field);
                valid = false;
            }
        });

        if (!valid) return;

        // ✔️ SUCCESS MESSAGE
        const successMessage = document.createElement("div");
        successMessage.classList.add("success-box");
        successMessage.textContent = 
            "Your order has been submitted. We will give you feedback on your email.";

        form.reset();  // Clears form
        fields.forEach(f => f.classList.remove("valid"));

        form.appendChild(successMessage);

        // Remove message after 5 seconds (optional)
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const fields = form.querySelectorAll("input, textarea");

    // Real-time validation
    fields.forEach(field => {
        field.addEventListener("input", () => validateField(field));
    });

    function validateField(field) {
        const error = field.nextElementSibling;
        
        if (field.value.trim() === "") {
            error.textContent = field.name + " is required";
            field.classList.add("error");
            field.classList.remove("valid");
        } else {
            error.textContent = "";
            field.classList.remove("error");
            field.classList.add("valid");
        }
    }

    // Submit event
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let valid = true;
        fields.forEach(field => {
            if (field.value.trim() === "") {
                validateField(field);
                valid = false;
            }
        });
        if (!valid) return;

        // ✔️ SUCCESS MESSAGE
        const successMessage = document.createElement("div");
        successMessage.classList.add("success-box");
        successMessage.textContent = 
            "Your message has been submitted. We will give you a call.";

        form.reset();
        fields.forEach(f => f.classList.remove("valid"));

        form.appendChild(successMessage);

        // Remove after 5 seconds
        setTimeout(() => successMessage.remove(), 5000);
    });
});
