window.addEventListener("scroll", function () {
    const textElement = document.querySelector(".sections");

    if (window.scrollY > 200) {
        textElement.classList.add("scrolled");
    } else {
        textElement.classList.remove("scrolled");
    }
});