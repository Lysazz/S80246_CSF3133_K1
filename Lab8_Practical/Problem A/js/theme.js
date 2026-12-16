
/* =========================================
   PANTAI PERMAI RESORT
   CUSTOM JAVASCRIPT
========================================= */


/* 1. AUTOMATIC FOOTER YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* 2. BOOKING FORM VALIDATION */

const bookingForm = document.getElementById("bookingForm");
const successAlert = document.getElementById("successAlert");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Update date validation before checking the form
        validateBookingDates();

        // Add Bootstrap validation styling
        bookingForm.classList.add("was-validated");

        // Stop submission if any field is invalid
        if (!bookingForm.checkValidity()) {
            event.stopPropagation();
            return;
        }

        // Display success message
        successAlert.classList.remove("d-none");

        // Reset form fields
        bookingForm.reset();

        // Remove validation styling
        bookingForm.classList.remove("was-validated");

        // Reset custom date validation
        validateBookingDates();

        // Scroll to success message
        successAlert.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}


/* 3. CHECK-IN AND CHECK-OUT DATE VALIDATION */

const checkIn = document.getElementById("checkIn");
const checkOut = document.getElementById("checkOut");

function validateBookingDates() {

    if (!checkIn || !checkOut) {
        return;
    }

    const today = new Date();
    const todayString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    checkIn.min = todayString;

    if (checkIn.value) {

        checkOut.min = checkIn.value;

        if (checkOut.value && checkOut.value <= checkIn.value) {
            checkOut.setCustomValidity(
                "Check-out date must be after check-in date."
            );
        } else {
            checkOut.setCustomValidity("");
        }

    } else {

        checkOut.min = todayString;
        checkOut.setCustomValidity("");

    }

}

if (checkIn && checkOut) {

    checkIn.addEventListener("change", function () {
        validateBookingDates();
    });

    checkOut.addEventListener("change", function () {
        validateBookingDates();
    });

    validateBookingDates();

}


/* 4. CLOSE MOBILE NAVBAR AFTER CLICKING A LINK */

const navbarMenu = document.getElementById("mainNavbar");

const navbarLinks = document.querySelectorAll(
    "#mainNavbar .nav-link"
);

navbarLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (
            navbarMenu &&
            navbarMenu.classList.contains("show")
        ) {

            const collapseInstance =
                bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            collapseInstance.hide();

        }

    });

});


/* 5. HIGHLIGHT ACTIVE NAVIGATION LINK */

const pageSections = document.querySelectorAll(
    "main section[id]"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const sectionId = entry.target.id;

                    navbarLinks.forEach(function (link) {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") === "#" + sectionId
                        ) {
                            link.classList.add("active");
                        }

                    });

                }

            });

        },
        {
            rootMargin: "-25% 0px -65% 0px"
        }
    );

    pageSections.forEach(function (section) {
        sectionObserver.observe(section);
    });

}
