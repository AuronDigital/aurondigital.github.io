/**
 * ==========================================================
 * Smooth Scroll
 * ==========================================================
 */

const Scroll = (() => {

    function init() {

        document.querySelectorAll('a[href^="#"]')

            .forEach(anchor => {

                anchor.addEventListener("click", function (e) {

                    const target = document.querySelector(this.getAttribute("href"));

                    if (!target) return;

                    e.preventDefault();

                    target.scrollIntoView({

                        behavior: "smooth"

                    });

                });

            });

    }

    return {

        init

    };

})();