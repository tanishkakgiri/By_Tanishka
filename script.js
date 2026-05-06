window.onload = function () {

    const btn = document.getElementById("startBtn");
    const message = document.getElementById("message");

    btn.onclick = function () {

        const audio = document.getElementById("scaryAudio");
        audio.play();

        btn.style.display = "none";

        const lines = [
            "Happy Birthday...",
            "Ayan...",
            "I have been waiting...",
            "for you...",
            "It's nothing much",
            "Are you....",
            "Scared?"
        ];

        let line = 0;

        function typeLine() {

            if (line >= lines.length) {
                showChoices();
                return;
            }

            let text = lines[line];
            let i = 0;

            const typing = setInterval(function () {

                message.innerHTML = text.substring(0, i + 1) + "_";
                i++;

                if (i >= text.length) {

                    clearInterval(typing);
                    message.innerHTML = text;

                    line++;

                    setTimeout(function () {
                        message.innerHTML = "";
                        typeLine();
                    }, 1500);
                }

            }, 190);
        }

        function showChoices() {

            const yesBtn = document.createElement("button");
            const noBtn = document.createElement("button");

            yesBtn.innerHTML = "YES";
            noBtn.innerHTML = "NO";

            yesBtn.style.margin = "10px";
            noBtn.style.margin = "10px";

            document.querySelector(".card").appendChild(yesBtn);
            document.querySelector(".card").appendChild(noBtn);

            noBtn.onclick = function () {
                noBtn.innerHTML = "...";
            };

            yesBtn.onclick = function () {

                document.body.style.transition = "opacity 1s";
                document.body.style.opacity = "0";

                setTimeout(function () {
                    window.location.href = "birthday.html";
                }, 1000);
            };
        }

        typeLine();
    };
};