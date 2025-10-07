document.addEventListener("DOMContentLoaded", () => {
    /* Zavření mobilního menu */
    const closeMobileMenu = () => {
        if (window.innerWidth <= 840) {
            const menu = document.querySelector("nav ul");
            const btn = document.querySelector(".mobile-menu-toggle");
            if (menu.classList.contains("open")) {
                menu.classList.remove("open");
                icon.src = "img/burger-icon.png";
            }
        }
    };

    /* Plynulý scroll k sekci */
    const scrollTo = (el, duration = 1000, offset = 100) => {
        const start = window.pageYOffset;
        const end = el.getBoundingClientRect().top + start - offset;
        const distance = end - start;
        let startTime;

        const ease = t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

        const step = time => {
            if (!startTime) startTime = time;
            const progress = Math.min((time - startTime) / duration, 1);
            window.scrollTo(0, start + distance * ease(progress));
            if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
    };

    /* Najde všechny odkazy/tlačítka s data-scroll */
    const scrollLinks = document.querySelectorAll("[data-scroll]");
    const sections = document.querySelectorAll("main section");
    let ignoreScroll = false;

    /* Klik na logo: nahoru, zruší active, zavře menu */
    const logo = document.querySelector("#logo");
    if (logo) {
        logo.addEventListener("click", e => {
            e.preventDefault();
            scrollTo(document.body, 1000, 0);
            scrollLinks.forEach(l => l.classList.remove("active"));
            closeMobileMenu();
        });
    }

    /* Klik na libovolný prvek s data-scroll */
    scrollLinks.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            const target = document.querySelector(link.dataset.scroll);
            if (!target) return;

            // zvýraznění jen pokud je to link z navigace
            if (link.closest("nav")) {
                scrollLinks.forEach(l => l.classList.remove("active"));
                link.classList.add("active");
            }

            ignoreScroll = true;
            setTimeout(() => ignoreScroll = false, 300);

            scrollTo(target, 1000, 80);
            closeMobileMenu();
        });
    });

    /* Highlight sekce v menu při scrollu */
    let scrollTimeout;
    const activateLinkOnScroll = () => {
        if (ignoreScroll) return;

        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            const scrollPos = window.scrollY + 90;

            /* Úplně nahoře není žádný aktivní link */
            if (window.scrollY < 50) {
                scrollLinks.forEach(l => l.classList.remove("active"));
                return;
            }

            /* Najde nejbližší sekci k aktuální pozici při scrollu */
            let closestSection = null;
            let closestDistance = Infinity;
            sections.forEach(section => {
                const top = section.offsetTop;
                const distance = Math.abs(scrollPos - top);
                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestSection = section;
                }
            });

            /* Aktivuje link odpovídající nejbližší sekci (jen v navu) */
            if (closestSection) {
                const id = closestSection.className.split(" ")[0];
                const link = document.querySelector(`nav ul li a[data-scroll=".${id}"]`);
                if (link && !link.classList.contains("active")) {
                    scrollLinks.forEach(l => l.classList.remove("active"));
                    link.classList.add("active");
                }
            }
        }, 20);
    };

    window.addEventListener("scroll", activateLinkOnScroll);

    /* Načtení stránky nahoře */
    window.scrollTo(0, 0);
});
