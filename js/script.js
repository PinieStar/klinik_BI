  const btn = document.getElementById("hamburger-btn");
    const menu = document.getElementById("mobile-menu");
    const links = document.querySelectorAll(".mobile-link");

    btn.addEventListener("click", () => {
        if (menu.classList.contains("max-h-0")) {
            menu.classList.remove("max-h-0");
            menu.classList.add("max-h-96");
        } else {
            menu.classList.add("max-h-0");
            menu.classList.remove("max-h-96");
        }
    });

    links.forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.add("max-h-0");
            menu.classList.remove("max-h-96");
        });
    });