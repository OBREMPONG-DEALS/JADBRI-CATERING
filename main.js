// ================================
// MOBILE MENU
// ================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const menuOverlay = document.querySelector(".menu-overlay");

if (menuToggle && navLinks) {

    // Open / Close Menu
    menuToggle.addEventListener("click", (e) => {

        e.stopPropagation();

        navLinks.classList.toggle("active");

        if(menuOverlay){
            menuOverlay.classList.toggle("active");
        }

    });

    // Prevent clicks inside menu from closing it
    navLinks.addEventListener("click", (e) => {
        e.stopPropagation();
    });

    // Close menu when clicking anywhere outside
    document.addEventListener("click", () => {

        navLinks.classList.remove("active");

        if(menuOverlay){
            menuOverlay.classList.remove("active");
        }

    });

    // Close menu when clicking a menu link
    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            if(menuOverlay){
                menuOverlay.classList.remove("active");
            }

        });

    });

}

// Overlay Click
if(menuOverlay){

    menuOverlay.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuOverlay.classList.remove("active");

    });

}


// ================================
// BOOKING FORM TO WHATSAPP
// ================================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const date = document.getElementById("date").value;
        const eventType = document.getElementById("eventType").value;
        const message = document.getElementById("message").value;

        const whatsappMessage =
`*NEW BOOKING REQUEST*

Name: ${name}
Phone: ${phone}
Event Type: ${eventType}
Event Date: ${date}

Additional Details:
${message}`;

        const whatsappURL =
`https://wa.me/233244159236?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank");

        bookingForm.reset();

    });

}


// ================================
// GALLERY LIGHTBOX
// ================================

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeLightbox = document.querySelector(".close-lightbox");

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        if(lightbox && lightboxImg){
            lightbox.style.display = "flex";
            lightboxImg.src = image.src;
        }

    });

});

if(closeLightbox){

    closeLightbox.addEventListener("click", () => {

        lightbox.style.display = "none";

    });

}

if(lightbox){

    lightbox.addEventListener("click", (e) => {

        if(e.target === lightbox){

            lightbox.style.display = "none";

        }

    });

}
