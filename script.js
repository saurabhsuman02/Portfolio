document.addEventListener("DOMContentLoaded", function () {

/* Smooth Scroll */
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
    });
});

/* Fade In Animations */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-section");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll("section").forEach(sec => observer.observe(sec));

/* Navbar Active Link */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let scrollPos = window.scrollY + 200;

    sections.forEach(section => {
        if (scrollPos >= section.offsetTop &&
            scrollPos < section.offsetTop + section.offsetHeight) {

            navLinks.forEach(link => link.classList.remove("active"));
            document
                .querySelector(`.nav-links a[href="#${section.id}"]`)
                .classList.add("active");
        }
    });
});

/* Back To Top Button */
const toTopBtn = document.createElement("div");
toTopBtn.innerHTML = "↑";
toTopBtn.classList.add("back-to-top");
document.body.appendChild(toTopBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        toTopBtn.classList.add("show");
    } else {
        toTopBtn.classList.remove("show");
    }
});

toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* Project Card Tilt */
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        card.style.transform =
            `rotateX(${y / 20}deg) rotateY(${x / 20}deg) scale(1.03)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform =
            "rotateX(0deg) rotateY(0deg) scale(1)";
    });
});

}); // END DOMContentLoaded
