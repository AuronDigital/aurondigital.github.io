/**
 * ==========================================================
 * Mobile Menu
 * ==========================================================
 */

const Menu = (() => {

    const toggle = document.querySelector(".header__toggle");

    const nav = document.querySelector(".header__nav");

    function init() {

        if (!toggle) return;

        toggle.addEventListener("click", toggleMenu);

    }

    function toggleMenu() {

        nav.classList.toggle("header__nav--open");

        const expanded = toggle.getAttribute("aria-expanded") === "true";

        toggle.setAttribute("aria-expanded", !expanded);

    }

    return {

        init

    };

})();