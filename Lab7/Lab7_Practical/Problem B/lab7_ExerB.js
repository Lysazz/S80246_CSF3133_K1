
// =====================================
// 1. GET FORM ELEMENTS
// =====================================

// Select the registration form
const form = document.getElementById("membership-form");

// Select all required fields
const fields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

// Select progress bar elements
const bar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const progressMessage = document.getElementById("progress-message");


// =====================================
// 2. UPDATE PROGRESS BAR
// =====================================

function updateProgress() {

    // Count completed fields
    let completedFields = 0;

    fields.forEach(function(field) {

        if (field.value.trim() !== "" && field.checkValidity()) {
            completedFields++;
        }

    });

    // Calculate percentage
    let progress = (completedFields / fields.length) * 100;

    // Update progress bar width
    bar.style.width = progress + "%";

    // Display percentage
    progressText.textContent = progress + "%";

    // Display completion message
    if (progress === 100) {

        progressMessage.textContent = "Ready to submit!";

    } else {

        progressMessage.textContent = "";
    }

}


// =====================================
// 3. MONITOR FORM INPUTS
// =====================================

// Update progress whenever a field changes
fields.forEach(function(field) {

    field.addEventListener("input", updateProgress);

    field.addEventListener("change", updateProgress);

});


// =====================================
// 4. FORM SUBMISSION
// =====================================

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (form.checkValidity()) {
        alert("Thank you for joining KampusFit Club!");

        form.reset();
        updateProgress();
    } else {
        form.reportValidity();
    }
});




// =====================================
// 5. INITIAL PROGRESS
// =====================================

// Start progress at 0%
updateProgress();
