
document.addEventListener("DOMContentLoaded", () => {
    // Animate sections when they enter the screen
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    document.querySelectorAll(".videos, .community").forEach(section => {
        section.classList.add("reveal");
        observer.observe(section);
    });

    // Handle unavailable YouTube thumbnails
    document.querySelectorAll(".thumbnail").forEach(img => {
        img.addEventListener("error", () => {
            if (!img.dataset.fallback) {
                img.dataset.fallback = "true";
                img.src = "https://placehold.co/640x360/191919/e63946?text=OfficialRoost";
            }
        });
    });
});
