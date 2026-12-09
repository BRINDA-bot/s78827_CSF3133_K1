// ==========================================
// FORM COMPLETION PROGRESS BAR (25% PER FIELD)
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    // Select all 4 required form fields (name, email, phone, preferred activity)
    const fields = document.querySelectorAll(".track-field");
    const progressBar = document.getElementById("form-progress");
    const statusText = document.getElementById("progress-status");
    const membershipForm = document.getElementById("membership-form");

    // Function to recalculate progress whenever a field is typed in or cleared
    function updateProgress() {
        let filledCount = 0;

        fields.forEach(function (field) {
            if (field.value.trim() !== "") {
                filledCount++;
            }
        });

        // Each of the 4 fields contributes 25%
        const percentage = filledCount * 25;
        progressBar.style.width = percentage + "%";
        progressBar.textContent = percentage + "%";

        // Display completion message at 100%
        if (percentage === 100) {
            statusText.textContent = "Ready to submit!";
        } else {
            statusText.textContent = "Complete all 4 fields below to unlock submission.";
        }
    }

    // Attach both 'input' and 'change' listeners so typing, clearing, or selecting updates immediately
    fields.forEach(function (field) {
        field.addEventListener("input", updateProgress);
        field.addEventListener("change", updateProgress);
    });

    // Optional confirmation alert on form submission
    membershipForm.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Thank you for joining KampusFit Club! Your registration has been submitted.");
        membershipForm.reset();
        updateProgress();
    });
});