document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll("button").forEach(button => {

        button.addEventListener("click", function (e) {

            const onclick = this.getAttribute("onclick");

            if (onclick && onclick.includes("window.location.href")) {

                e.preventDefault();

                const tujuan = onclick.match(/'([^']+)'/)[1];

                document.body.classList.add("fade-out");

                setTimeout(function () {

                    window.location.href = tujuan;

                }, 600);

            }

        });

    });

});