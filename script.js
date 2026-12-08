
/* Mobile Navigation */

let menuBtn = document.getElementById("menu-btn");

let navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});

// Close menu after clicking a link

let links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


/* Share Startup Idea */

let ideaForm = document.getElementById("idea-form");

ideaForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("idea-name").value;

    let startup = document.getElementById("startup-name").value;

    let category = document.getElementById("idea-category").value;

    let description = document.getElementById("idea-description").value;

    // Create a new idea card

    let card = document.createElement("div");

    card.classList.add("idea-card");

    let content = document.createElement("div");

    content.classList.add("card-content");

    let categoryText = document.createElement("span");

    categoryText.classList.add("category");

    categoryText.textContent = category;

    let heading = document.createElement("h3");

    heading.textContent = startup;

    let paragraph = document.createElement("p");

    paragraph.textContent = description;

    let author = document.createElement("p");

    author.classList.add("idea-author");

    author.textContent = "By: " + name;

    content.appendChild(categoryText);

    content.appendChild(heading);

    content.appendChild(paragraph);

    content.appendChild(author);

    card.appendChild(content);

    // Add the card to the website

    document.querySelector(".idea-grid").appendChild(card);

    document.getElementById("idea-result").textContent =
        "Your startup idea was added successfully!";

    ideaForm.reset();

});


/* Contact Form */

let contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("contact-name").value;

    document.getElementById("contact-result").textContent =
        "Thank you " + name + "! Your message was received.";

    contactForm.reset();

});
