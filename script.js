// script.js

document.addEventListener("DOMContentLoaded", () => {
    // --- Menú responsive ---
    const nav = document.querySelector("nav");
    if (nav) {
        const toggleBtn = document.createElement("button");
        toggleBtn.textContent = "☰"; // ícono hamburguesa
        toggleBtn.classList.add("menu-toggle");
        nav.parentNode.insertBefore(toggleBtn, nav);

        toggleBtn.addEventListener("click", () => {
            nav.classList.toggle("active");
        });
    }

    // --- Scroll suave ---
    document.querySelectorAll("nav a").forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // --- Animación de aparición con Intersection Observer ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // evita reanimar cada vez
            }
        });
    }, { threshold: 0.2 });

    // Observar secciones, tarjetas y proyectos
    document.querySelectorAll("section, .card, #proyectos li").forEach(el => {
        observer.observe(el);
    });
});
