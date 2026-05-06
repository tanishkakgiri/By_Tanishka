window.onload = function () {

    const music = document.getElementById("bgMusic");

    music.volume = 0;

    music.play();

    let volume = 0;

    const fadeIn = setInterval(() => {

        if (volume < 0.35) {

            volume += 0.01;
            music.volume = volume;

        } else {

            clearInterval(fadeIn);
        }

    }, 120);
};