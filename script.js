const elementos = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
    elementos.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 50) {
            el.classList.add("visible");
        }
    });
});