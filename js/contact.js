/* ==========================================================================
   Balaji Fast Food - Contact Form Validation & FormSubmit API
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contact-form");
    const successModalEl = document.getElementById("successModal");
    let successModalObj = null;

    if (successModalEl && typeof bootstrap !== 'undefined') {
        successModalObj = new bootstrap.Modal(successModalEl);
    }

    if (!contactForm) return;

    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Inputs
        const nameInput = document.getElementById("form-name");
        const emailInput = document.getElementById("form-email");
        const phoneInput = document.getElementById("form-phone");
        const messageInput = document.getElementById("form-message");
        const submitBtn = contactForm.querySelector("button[type='submit']");

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const message = messageInput.value.trim();

        // Simple validation
        if (!name || !email || !phone || !message) {
            alert("Please fill in all the required fields.");
            return;
        }

        // Disable button & show loading state
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin me-2"></i> Sending...';

        try {
            // Using FormSubmit AJAX endpoint (using a placeholder email which the user can change)
            const response = await fetch("https://formsubmit.co/ajax/your-email@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    Name: name,
                    Email: email,
                    Phone: phone,
                    Message: message
                })
            });

            const result = await response.json();

            if (response.ok && result.success === "true") {
                // Show custom bootstrap success modal
                if (successModalObj) {
                    successModalObj.show();
                } else {
                    alert("Thank you! Your message has been sent successfully.");
                }

                // Reset Form
                contactForm.reset();
            } else {
                throw new Error("Form submission failed.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Something went wrong. Please try again later or contact us directly via WhatsApp.");
        } finally {
            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    });
});
