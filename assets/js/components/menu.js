/**
 * ==========================================================
 * Mobile Menu
 * ==========================================================
 */

const Menu = (() => {

    const toggle = document.querySelector(".header__toggle");

    const nav = document.querySelector(".header__nav");

    function init() {

        if (!toggle || !nav) return;

        toggle.addEventListener("click", () => setOpen(!isOpen()));

        // Fecha ao clicar em um link ou pressionar Esc
        nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setOpen(false)));

        document.addEventListener("keydown", e => {

            if (e.key === "Escape" && isOpen()) {

                setOpen(false);

                toggle.focus();

            }

        });

    }

    function isOpen() {

        return nav.classList.contains("header__nav--open");

    }

    function setOpen(open) {

        nav.classList.toggle("header__nav--open", open);

        toggle.setAttribute("aria-expanded", String(open));

        toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");

        toggle.textContent = open ? "✕" : "☰";

    }

    return {

        init

    };

})();
