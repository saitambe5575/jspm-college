// Interactive Alert for Contact Form
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.querySelector(".contact-section form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault(); // Page reload hone thambvato
            alert("Thank you! Your message has been sent successfully.");
            contactForm.reset(); // Form clear karto
        });
    }
});
