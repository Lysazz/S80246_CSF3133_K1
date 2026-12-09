
// =====================================
// 1. AUTOMATIC SLIDESHOW
// =====================================

let slideIndex = 0;

function showSlides() {

    // Get all slideshow images
    let slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide
    slideIndex++;

    // Restart from the first slide
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display the current slide
    slides[slideIndex - 1].style.display = "block";

    // Change slide every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();


// =====================================
// 2. VOLUNTEER REGISTRATION PROGRESS
// =====================================

let progress = 0;

// Get HTML elements
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const bar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const fullMessage = document.getElementById("full-message");

// Function to update progress
function updateProgress() {

    // Update progress bar width
    bar.style.width = progress + "%";

    // Display percentage
    progressText.textContent = progress + "%";

    // Check registration status
    if (progress === 100) {

        fullMessage.textContent = "Registration full!";

        // Disable Join button
        joinButton.disabled = true;

    } else {

        fullMessage.textContent = "";

        joinButton.disabled = false;
    }
}

// Join button event
joinButton.addEventListener("click", function() {

    if (progress < 100) {

        progress += 10;

        updateProgress();
    }

});

// Reset button event
resetButton.addEventListener("click", function() {

    progress = 0;

    updateProgress();

});


// =====================================
// 3. FAQ COLLAPSIBLE SECTION
// =====================================

// Select all FAQ buttons
const faqButtons = document.querySelectorAll(".collapsible");

// Add click event to each FAQ
faqButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the answer panel
        const panel = button.nextElementSibling;

        // Open or close the selected answer
        panel.classList.toggle("open");

        // Change plus/minus symbol
        const symbol = button.querySelector("span");

        if (symbol) {
            symbol.textContent =
                panel.classList.contains("open") ? "−" : "+";
        }

    });

});
