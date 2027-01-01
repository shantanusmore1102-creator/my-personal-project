// Shared interactions across all Travel Agency pages.
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-links");

  const updateNavbar = () => {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 80);
  };
  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      document.body.classList.toggle("menu-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        document.body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  const travelDate = document.querySelector("#travel-date");
  if (travelDate) travelDate.min = new Date().toISOString().split("T")[0];

  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let valid = true;
      contactForm.querySelectorAll(".form-group").forEach((group) => group.classList.remove("error"));

      const name = contactForm.querySelector("#name");
      const email = contactForm.querySelector("#email");
      const destination = contactForm.querySelector("#destination");
      const message = contactForm.querySelector("#message");
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (name.value.trim().length < 2) {
        name.closest(".form-group").classList.add("error");
        valid = false;
      }
      if (!emailPattern.test(email.value.trim())) {
        email.closest(".form-group").classList.add("error");
        valid = false;
      }
      if (!destination.value) {
        destination.closest(".form-group").classList.add("error");
        valid = false;
      }
      if (message.value.trim().length < 10) {
        message.closest(".form-group").classList.add("error");
        valid = false;
      }

      const success = contactForm.querySelector(".form-success");
      if (valid) {
        success.classList.add("show");
        contactForm.reset();
        setTimeout(() => success.classList.remove("show"), 5000);
      } else {
        success.classList.remove("show");
      }
    });
  }

  document.querySelectorAll(".contact-form input, .contact-form select, .contact-form textarea").forEach((field) => {
    field.addEventListener("input", () => field.closest(".form-group")?.classList.remove("error"));
  });
});
document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");
    const bookingMessage = document.getElementById("bookingMessage");
    const travelDate = document.getElementById("travelDate");

    if (!bookingForm) return;

    // Prevent selection of past dates
    const today = new Date();
    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    travelDate.min = localToday;

    // Booking form submission
    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const email = document.getElementById("customerEmail").value.trim();
        const destination = document.getElementById("destination").value;
        const date = travelDate.value;
        const travellers = document.getElementById("travellers").value;
        const packageType = document.getElementById("packageType").value;

        if (!name || !email || !destination || !date || !travellers || !packageType) {
            bookingMessage.textContent = "Please fill in all details.";
            bookingMessage.style.color = "red";
            return;
        }

        const selectedDate = new Date(date + "T00:00:00");

        if (selectedDate < new Date(localToday + "T00:00:00")) {
            bookingMessage.textContent = "Please select a future travel date.";
            bookingMessage.style.color = "red";
            return;
        }

        bookingMessage.style.color = "green";
        bookingMessage.textContent =
            "Thank you, " + name +
            "! Your booking request for " + destination +
            " has been received. We will contact you soon.";

        bookingForm.reset();

        travelDate.min = localToday;
    });

});
// NEWSLETTER SUBSCRIPTION //

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("newsletterEmail").value;

        document.getElementById("newsletterMessage").textContent =
            "Thank you! Your subscription demo is successful.";

        newsletterForm.reset();

    });

}

// CONTACT PAGE FORM (contact.html) //
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (!contactForm || !formMessage) return;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9+\-\s()]{7,}$/;

    function showError(text) {
        formMessage.style.color = "#b65f54";
        formMessage.textContent = text;
    }

    // A package clicked on the Tour Packages page is passed in the link
    const packageName = (new URLSearchParams(window.location.search).get("package") || "").trim();

    if (packageName) {
        const subjectField = document.getElementById("subject");
        const messageField = document.getElementById("message");

        if (subjectField && !subjectField.value) subjectField.value = "Enquiry: " + packageName;
        if (messageField && !messageField.value) {
            messageField.value =
                "Hello, I would like to know more about the " + packageName + " package.";
        }
    }

    // Clear the old message as soon as the visitor starts typing again
    contactForm.addEventListener("input", function () {
        formMessage.textContent = "";
    });

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name.length < 2) {
            showError("Please enter your name (at least 2 characters).");
            return;
        }
        if (!emailPattern.test(email)) {
            showError("Please enter a valid email address, for example name@example.com.");
            return;
        }
        if (phone && !phonePattern.test(phone)) {
            showError("Please enter a valid phone number, or leave the phone field empty.");
            return;
        }
        if (subject.length < 2) {
            showError("Please enter a subject.");
            return;
        }
        if (message.length < 10) {
            showError("Please write a message of at least 10 characters.");
            return;
        }

        formMessage.style.color = "#167d9a";
        formMessage.textContent =
            "Thank you, " + name + "! Your message has been received. We will get back to you soon.";

        contactForm.reset();
    });

});


// DESTINATIONS PAGE: highlight the destination picked in the home page search //
document.addEventListener("DOMContentLoaded", function () {

    const params = new URLSearchParams(window.location.search);
    const wanted = (params.get("destination") || "").trim().toLowerCase();

    if (!wanted) return;

    const card = document.getElementById(wanted.replace(/\s+/g, "-"));

    if (!card) return;

    card.classList.add("is-matched");
    card.scrollIntoView({ behavior: "smooth", block: "center" });

});
