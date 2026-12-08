
/* ==============================
   1. AUTOMATIC SLIDESHOW
================================= */

const slides = [
    {
        image: "images/slide1.jpg",
        caption: "Exploring New Places"
    },
    {
        image: "images/slide2.jpg",
        caption: "Moments of Creativity"
    },
    {
        image: "images/slide3.jpg",
        caption: "A Chapter Before University"
    }
];

let currentSlide = 0;

function showSlide(index) {
    currentSlide = index;

    const image = document.getElementById("slideImage");
    const caption = document.getElementById("slideCaption");
    const counter = document.getElementById("slideCounter");
    const dots = document.querySelectorAll(".dot");

    image.style.opacity = 0;

    setTimeout(() => {
        image.src = slides[currentSlide].image;
        caption.textContent = slides[currentSlide].caption;

        counter.textContent =
            `0${currentSlide + 1} / 0${slides.length}`;

        image.style.opacity = 1;
    }, 250);

    dots.forEach(dot => dot.classList.remove("active"));
    dots[currentSlide].classList.add("active");
}

// Change slide every 3 seconds
setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}, 3000);


/* ==============================
   2. COLLAPSIBLE FAQ
================================= */

const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {

    question.addEventListener("click", function() {

        const answer = this.nextElementSibling;
        const icon = this.querySelector("span");
        const isOpen = answer.style.maxHeight;

        // Close other FAQ items
        document.querySelectorAll(".faq-answer").forEach(item => {
            item.style.maxHeight = null;
        });

        document.querySelectorAll(".faq-question span").forEach(item => {
            item.textContent = "+";
        });

        // Open selected FAQ
        if (!isOpen) {
            answer.style.maxHeight = answer.scrollHeight + "px";
            icon.textContent = "−";
        }

    });

});


/* ==============================
   3. SKILLS PROGRESS BAR
================================= */

const progressBars = document.querySelectorAll(".progress-fill");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const progress = entry.target.dataset.progress;

            entry.target.style.width = progress + "%";

            observer.unobserve(entry.target);
        }

    });

}, { threshold: 0.3 });

progressBars.forEach(bar => {
    observer.observe(bar);
});


/* ==============================
   4. CONTACT FORM
================================= */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("formResponse").textContent =
        "Thank you, " + name + "! Your message has been received.";

    contactForm.reset();

});
