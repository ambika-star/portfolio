document.addEventListener("DOMContentLoaded", () => {

    /* SECTION ANIMATIONS */
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.2 });

    sections.forEach(section => {
        section.style.opacity = 0;
        section.style.transform = "translateY(40px)";
        section.style.transition = "all 0.8s ease";
        observer.observe(section);
    });

    /* DARK MODE TOGGLE */
    const toggle = document.getElementById("darkToggle");

    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        toggle.textContent =
            document.body.classList.contains("dark") ? "☀️" : "🌙";
    });


    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            status.textContent = "Please fill in all fields.";
            status.style.color = "red";
            return;
        }

        status.textContent = "Message validated successfully.";
        status.style.color = "green";
    });
    });