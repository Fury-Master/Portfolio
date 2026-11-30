const header = document.querySelector("header");
const links = document.querySelectorAll(".sections a");
const targets = [...links].map(a => documents.querySelector(a.getAttribute("href")));

function updateActiveLink() {
    const offset = header.offsetHeight + 20;
    let current = 0;

    targets.forEach((target, i) => {
        if (target && target.getBoundingClientRect().top <= offset) {
            current = i;
        }
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = targets.length - 1;
    }

    links.forEach((link, i) => link.classList.toggle("active", i === current));
}

window.addEventListener("scroll", updateActiveLink, {passive: true});
window.addEventListener("resize", updateActiveLink);
updateActiveLink();