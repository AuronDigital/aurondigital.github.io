/**
 * ==========================================================
 * Header Component
 * ==========================================================
 */

const Header = (() => {

    const header = document.querySelector("#header");

    function init() {

        if (!header) return;

        window.addEventListener("scroll", onScroll);

        onScroll();

    }

    function onScroll() {

        if (window.scrollY > 30) {

            header.classList.add("header--scrolled");

        } else {

            header.classList.remove("header--scrolled");

        }

    }

    return {

        init

    };

})();