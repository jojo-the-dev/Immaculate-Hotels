
/* =====================================================
   IMMACULATE HOSPITALITY
   Main JavaScript File
   Version 1.0

   Features:
   1. Website configuration
   2. Mobile navigation
   3. Booking date validation
   4. Booking form
   5. WhatsApp integration
   6. Gallery lightbox
   7. Offers and enquiries
   8. General user experience
===================================================== */


/* =====================================================
   1. WEBSITE CONFIGURATION

   Keep important website information here.
   When hotel details change, update them here.
===================================================== */

const HOTEL_CONFIG = {

    whatsappNumber: "2348032036061",

    hotels: {

        platinum: {
            name: "Immaculate Platinum Luxury Resorts",
            shortName: "Immaculate Platinum"
        },

        diamond: {
            name: "Immaculate Diamond Hotels",
            shortName: "Immaculate Diamond"
        }

    }

};


/* =====================================================
   2. GENERAL HELPER FUNCTIONS
===================================================== */

// Select one HTML element
function selectElement(selector) {
    return document.querySelector(selector);
}

// Select multiple HTML elements
function selectAll(selector) {
    return document.querySelectorAll(selector);
}

// Generate a WhatsApp link
function createWhatsAppLink(message) {

    const encodedMessage = encodeURIComponent(message);

    return `https://wa.me/${HOTEL_CONFIG.whatsappNumber}?text=${encodedMessage}`;

}

// Open WhatsApp with a prepared message
function openWhatsApp(message) {

    const whatsappURL = createWhatsAppLink(message);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

}

// Display a message to the visitor
function showMessage(message) {

    let notification = selectElement("#site-notification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "site-notification";

        notification.setAttribute("role", "status");

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(notification.hideTimer);

    notification.hideTimer = setTimeout(() => {

        notification.classList.remove("show");

    }, 3500);

}


/* =====================================================
   3. MOBILE NAVIGATION
===================================================== */

function initializeNavigation() {

    const menuToggle = selectElement("#menu-toggle");

    const navigation = selectElement(".navigation");

    if (!menuToggle || !navigation) return;


    // Open and close the mobile menu
    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // Close menu when a navigation link is clicked
    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(link => {

        link.addEventListener("click", function () {

            navigation.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });


    // Close menu when clicking outside it
    document.addEventListener("click", function (event) {

        const clickedInsideMenu = navigation.contains(event.target);

        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navigation.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* =====================================================
   4. BOOKING DATE VALIDATION
===================================================== */

function initializeDateValidation() {

    const checkin = selectElement("#checkin");

    const checkout = selectElement("#checkout");

    if (!checkin || !checkout) return;


    // Get today's date in local time
    function getToday() {

        const today = new Date();

        const year = today.getFullYear();

        const month = String(today.getMonth() + 1).padStart(2, "0");

        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;

    }


    // Prevent selecting dates in the past
    checkin.min = getToday();

    checkout.min = getToday();


    // Update checkout date whenever check-in changes
    checkin.addEventListener("change", function () {

        checkout.min = checkin.value || getToday();

        if (
            checkout.value &&
            checkin.value &&
            checkout.value <= checkin.value
        ) {

            checkout.value = "";

        }

    });

}


/* =====================================================
   5. BOOKING FORM FUNCTIONALITY
===================================================== */

function initializeBookingForm() {

    const bookingForm = selectElement("#booking-form");

    if (!bookingForm) return;


    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();


        // Collect booking information
        const hotel = selectElement("#hotel").value;

        const checkin = selectElement("#checkin").value;

        const checkout = selectElement("#checkout").value;

        const guests = selectElement("#guests").value;


        // Validate hotel selection
        if (!hotel || !HOTEL_CONFIG.hotels[hotel]) {

            showMessage("Please select the hotel you wish to visit.");

            return;

        }


        // Validate check-in date
        if (!checkin) {

            showMessage("Please select your check-in date.");

            return;

        }


        // Validate check-out date
        if (!checkout) {

            showMessage("Please select your check-out date.");

            return;

        }


        // Validate date sequence
        const checkinDate = new Date(checkin + "T00:00:00");

        const checkoutDate = new Date(checkout + "T00:00:00");

        const today = new Date();

        today.setHours(0, 0, 0, 0);


        if (checkinDate < today) {

            showMessage("Your check-in date cannot be in the past.");

            return;

        }


        if (checkoutDate <= checkinDate) {

            showMessage("Check-out must be after check-in.");

            return;

        }


        // Get selected hotel details
        const selectedHotel = HOTEL_CONFIG.hotels[hotel];


        // Prepare booking enquiry
        const message = `Hello, I would like to make a reservation.

Hotel: ${selectedHotel.name}

Check-in: ${checkin}

Check-out: ${checkout}

Number of guests: ${guests}

Please provide information about available rooms and rates.

Thank you.`;


        // Open WhatsApp
        openWhatsApp(message);

    });

}


/* =====================================================
   6. GALLERY LIGHTBOX
===================================================== */

function initializeGallery() {

    const galleryImages = selectAll(".gallery-grid img");

    if (!galleryImages.length) return;


    // Create lightbox container
    const lightbox = document.createElement("div");

    lightbox.id = "gallery-lightbox";

    lightbox.setAttribute("role", "dialog");

    lightbox.setAttribute("aria-modal", "true");

    lightbox.setAttribute("aria-label", "Gallery image viewer");

    lightbox.innerHTML = `

        <button class="lightbox-close" aria-label="Close gallery">
            &times;
        </button>

        <button class="lightbox-prev" aria-label="Previous image">
            &#10094;
        </button>

        <img src="" alt="Expanded gallery photograph">

        <button class="lightbox-next" aria-label="Next image">
            &#10095;
        </button>

        <p class="lightbox-caption"></p>

    `;

    document.body.appendChild(lightbox);


    const lightboxImage = lightbox.querySelector("img");

    const lightboxCaption = lightbox.querySelector(".lightbox-caption");

    const closeButton = lightbox.querySelector(".lightbox-close");

    const previousButton = lightbox.querySelector(".lightbox-prev");

    const nextButton = lightbox.querySelector(".lightbox-next");


    let currentImageIndex = 0;


    // Display selected image
    function showGalleryImage(index) {

        currentImageIndex =
            (index + galleryImages.length) % galleryImages.length;

        const selectedImage = galleryImages[currentImageIndex];

        lightboxImage.src = selectedImage.src;

        lightboxImage.alt = selectedImage.alt;

        lightboxCaption.textContent = selectedImage.alt;

    }


    // Open lightbox
    function openLightbox(index) {

        showGalleryImage(index);

        lightbox.classList.add("active");

        document.body.classList.add("lightbox-open");

        closeButton.focus();

    }


    // Close lightbox
    function closeLightbox() {

        lightbox.classList.remove("active");

        document.body.classList.remove("lightbox-open");

    }


    // Make gallery images clickable
    galleryImages.forEach((image, index) => {

        image.style.cursor = "pointer";

        image.setAttribute("tabindex", "0");

        image.setAttribute("role", "button");

        image.addEventListener("click", function () {

            openLightbox(index);

        });

        image.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openLightbox(index);

            }

        });

    });


    // Close button
    closeButton.addEventListener("click", closeLightbox);


    // Previous image
    previousButton.addEventListener("click", function () {

        showGalleryImage(currentImageIndex - 1);

    });


    // Next image
    nextButton.addEventListener("click", function () {

        showGalleryImage(currentImageIndex + 1);

    });


    // Close when clicking outside the photograph
    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });


    // Keyboard navigation
    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {

            closeLightbox();

        }

        if (event.key === "ArrowRight") {

            showGalleryImage(currentImageIndex + 1);

        }

        if (event.key === "ArrowLeft") {

            showGalleryImage(currentImageIndex - 1);

        }

    });

}


/* =====================================================
   7. HOTEL ENQUIRY FUNCTIONALITY
===================================================== */

// This function allows buttons or links to open
// WhatsApp with a hotel-specific enquiry.

function enquireAboutHotel(hotelType) {

    const hotel = HOTEL_CONFIG.hotels[hotelType];

    if (!hotel) {

        showMessage("Hotel information could not be found.");

        return;

    }

    const message = `Hello, I would like to make an enquiry about ${hotel.name}.

Please provide more information about your rooms, facilities and rates.

Thank you.`;

    openWhatsApp(message);

}


/* =====================================================
   8. OFFER ENQUIRY FUNCTIONALITY
===================================================== */

function enquireAboutOffer(hotelType, offerName) {

    const hotel = HOTEL_CONFIG.hotels[hotelType];

    if (!hotel) {

        showMessage("Please select a valid hotel.");

        return;

    }

    const message = `Hello, I would like to make an enquiry about the following offer.

Hotel: ${hotel.name}

Offer: ${offerName}

Please provide more information about the offer, availability and booking requirements.

Thank you.`;


    openWhatsApp(message);

}


/* =====================================================
   9. GENERAL USER EXPERIENCE
===================================================== */

function initializeGeneralExperience() {


    // Update footer year automatically
    const footerCopyright = selectElement(".footer-bottom p:first-child");

    if (footerCopyright) {

        footerCopyright.textContent =
            `© ${new Date().getFullYear()} Immaculate Hospitality. All Rights Reserved.`;

    }


    // Smooth scrolling for internal links
    const internalLinks = selectAll('a[href^="#"]');

    internalLinks.forEach(link => {

        link.addEventListener("click", function (event) {

            const targetID = this.getAttribute("href");

            if (!targetID || targetID === "#") return;

            const targetElement = selectElement(targetID);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }

        });

    });


    // Handle images that fail to load
    const images = selectAll("img");

    images.forEach(image => {

        image.addEventListener("error", function () {

            this.classList.add("image-error");

            this.alt = "Image currently unavailable";

        });

    });

}


/* =====================================================
   10. INITIALIZE THE WEBSITE
===================================================== */

// Run all website functionality after the HTML loads.

document.addEventListener("DOMContentLoaded", function () {

    initializeNavigation();

    initializeDateValidation();

    initializeBookingForm();

    initializeGallery();

    initializeGeneralExperience();

    console.log("Immaculate Hospitality website initialized successfully.");

});

/* =========================================
   13. TESTIMONIAL CAROUSEL
========================================= */

(function () {

    const carousel = document.getElementById("testimonial-carousel");

    if (!carousel) return;

    const track = document.getElementById("testimonial-track");
    const slides = Array.from(track.querySelectorAll(".testimonial-slide"));
    const dots = Array.from(
        document.querySelectorAll(".testimonial-dot")
    );

    const previousButton = document.getElementById("testimonial-prev");
    const nextButton = document.getElementById("testimonial-next");

    let currentSlide = 0;
    let autoplayInterval;

    function showSlide(index) {

        currentSlide = (index + slides.length) % slides.length;

        track.style.transform = `translateX(-${currentSlide * 100}%)`;

        dots.forEach((dot, dotIndex) => {

            dot.classList.toggle("active", dotIndex === currentSlide);

            dot.setAttribute(
                "aria-current",
                dotIndex === currentSlide ? "true" : "false"
            );

        });

    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function previousSlide() {
        showSlide(currentSlide - 1);
    }

    function startAutoplay() {

        stopAutoplay();

        autoplayInterval = setInterval(nextSlide, 6000);

    }

    function stopAutoplay() {

        clearInterval(autoplayInterval);

    }

    nextButton.addEventListener("click", function () {
        nextSlide();
        startAutoplay();
    });

    previousButton.addEventListener("click", function () {
        previousSlide();
        startAutoplay();
    });

    dots.forEach((dot, index) => {

        dot.addEventListener("click", function () {

            showSlide(index);
            startAutoplay();

        });

    });

    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", startAutoplay);

    carousel.addEventListener("focusin", stopAutoplay);
    carousel.addEventListener("focusout", startAutoplay);

    showSlide(0);
    startAutoplay();


    /* =====================================
       14. GUEST REVIEW FORM
    ====================================== */

    const reviewModal = document.getElementById("review-modal");

    const openReviewButton = document.getElementById("open-review-form");

    const closeReviewButton = document.getElementById("close-review-form");

    const reviewForm = document.getElementById("guest-review-form");

    const starButtons = document.querySelectorAll(
        "#review-star-picker button"
    );

    const ratingInput = document.getElementById("review-rating");

    const ratingHint = document.getElementById("rating-hint");


    // Open review form

    openReviewButton.addEventListener("click", function () {

        reviewModal.classList.add("active");

        reviewModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    });


    // Close review form

    function closeReviewModal() {

        reviewModal.classList.remove("active");

        reviewModal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }

    closeReviewButton.addEventListener("click", closeReviewModal);


    // Close when guest clicks outside the form

    reviewModal.addEventListener("click", function (event) {

        if (event.target === reviewModal) {
            closeReviewModal();
        }

    });


    // Close with Escape key

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && reviewModal.classList.contains("active")) {
            closeReviewModal();
        }

    });


    // Interactive star rating

    starButtons.forEach((button) => {

        button.addEventListener("click", function () {

            const selectedRating = Number(this.dataset.rating);

            ratingInput.value = selectedRating;

            starButtons.forEach((star) => {

                const starRating = Number(star.dataset.rating);

                star.classList.toggle(
                    "selected",
                    starRating <= selectedRating
                );

            });

            ratingHint.textContent = `${selectedRating} out of 5 stars selected.`;

        });

    });


    // Submit review to WhatsApp

    reviewForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("review-name").value.trim();

        const hotel = document.getElementById("review-hotel").value;

        const rating = ratingInput.value;

        const review = document.getElementById("review-message").value.trim();


        if (!rating) {

            ratingHint.textContent = "Please select a star rating before submitting.";

            return;

        }


        if (!name || !hotel || !review) {

            alert("Please complete all the fields before submitting.");

            return;

        }


        const message =
`Hello Immaculate Hospitality,

I would like to submit a guest review.

Guest name: ${name}

Hotel visited: ${hotel}

Rating: ${rating}/5 stars

Review:
${review}

Please review my feedback for possible publication on your website.`;


        const whatsappNumber = "2348032036061";

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


        window.open(whatsappURL, "_blank", "noopener,noreferrer");


        // Reset the form after opening WhatsApp

        reviewForm.reset();

        ratingInput.value = "";

        starButtons.forEach((star) => {
            star.classList.remove("selected");
        });

        ratingHint.textContent = "Select a rating from 1 to 5 stars.";

        closeReviewModal();

    });

})();