window.onload = function () {
    const bgm = document.getElementById("bgm");
    const playlistBtn = document.getElementById("playlistBtn");
    const playlistMenu = document.getElementById("playlistMenu");
    
    playlistBtn.addEventListener("click", () => {
        if (playlistMenu.style.display === "block") {
            playlistMenu.style.display = "none";
        } else {
            playlistMenu.style.display = "block";
        }
    });

    const envelope = document.getElementById("envelope");
    const welcomeText = document.getElementById("welcomeText");
    const typedText = document.getElementById("typedText");
    const nextBtn = document.getElementById("nextBtn");

    let opened = false;

    /* INIT STATE */
    envelope.style.opacity = "0";
    envelope.style.transform = "scale(0.9)";

    // ---------------- INTRO ----------------

    function typeIntro(lines, speed, callback) {
        let lineIndex = 0;
        let charIndex = 0;
        welcomeText.innerHTML = "";

        function type() {

            if (lineIndex < lines.length) {

                let currentLine = lines[lineIndex];

                let display = "";

                for (let i = 0; i < lineIndex; i++) {
                    display += lines[i] + "<br>";
                }

                display += currentLine.substring(0, charIndex);

                welcomeText.innerHTML = display;

                charIndex++;

                if (charIndex > currentLine.length) {
                    lineIndex++;
                    charIndex = 0;
                }

                setTimeout(type, speed);

            } else {
                welcomeText.innerHTML = lines.join("<br>");
                callback();
            }
        }

        type();
    }

    typeIntro(
        [
            "✨ Welcome to the Main Page ✨",
            "The real story begins here.."
        ],
        70,
        () => {

            setTimeout(() => {
                welcomeText.style.opacity = "0";

                setTimeout(() => {
                    welcomeText.style.display = "none";

                    envelope.style.opacity = "1";
                    envelope.style.transform = "scale(0.9)";

                }, 900);

            }, 500);
        }
    );

    // ---------------- OPEN ENVELOPE ----------------

    window.openLetter = function () {
        const playlist = document.getElementById("playlistContainer");

        if (opened) return;
        opened = true;

        bgm.volume = 0;
        bgm.play();
        
        let v = 0;
        let fade = setInterval(() => {
            
            if (v < 0.3) {
                v += 0.02;
                bgm.volume = v;
            
            } else {
                
                clearInterval(fade);
            }
        
        }, 100);

        envelope.classList.add("open");

        setTimeout(() => {
            startTypingLetter();
        }, 900);
    };

    // ---------------- LETTER ----------------

    const letterText =
`wssppp brroo

A letter by me cuz ik u since 2nd grade (in my letter u wrote that uk me since 6th grade..che).. yeah so anyways
Hello little monkey i hope ur day went nicee.. yeah and i read ur letter that u gave me and i realised that 'we' share a LOT of memories together. 
Reflecting on the years that've passed by, moments i've cherished with you along with our other friends are lowk peak. 2nd, 3rd grade when we met u were still as annoying as u re rn, then COVID came it was a 'great phase', we used to text through school gmail, then google meet classes, then came 6th, it was helllaa fun, like we used to bully each other a lot, u were very short at that time, then came 7th, tanu ma'am's class and it was THE best class with you. 8th grade it was shobha, starting nd all full we sat at the back and got scolded for uk stuff, then out friendship became more 'discoverable' uk, with ooty adding to it. 9th, our year was peak, loads of fun, christmas parties, annual day ehehe i have a lot of ugly pics of u frm then, and what else uh yeah ur hair became wavy wavy unlike how it was in 8th full straight yh then came 10th, a phase we going through now... 
And yeah dont forget abt the pics i keep taking of u while we on call(its gonna continue dw). 
This is actually the very first time i've coded a whole webpage for someone, and it had to be you!! (took me 3 days, it was pretty hard cuz me coding after like 2 whole yrssss so i had to figure out stuff woke up til 2am for 3 nights ehehe)
And yeah u piss me off very often but dw u can continue doing it ehehe U DONT EVEN REMEMBER THAT WE MET FIRSTLY IN 2ND GRADE BRO THATS WHY EVEN MONKEYS BETTER THAN U ATLEAST THEY GOT A BRAIN U GOT NONE TO STORE INFORMATION

From random school moments to all the stupid/funny memories we somehow collected over the years… you’ve been part of so much of my life for so long that it’s hard to imagine things without you in them.
We’ve changed a lot since then, but somehow our friendship stayed. And I genuinely hope it always does.
You’re one of those people I can never fully replace no matter what happens later in life.
So yeah… this little website is basically proof that your birthday caused a whole coding side quest 💀✨
Thank you for all the memories, the laughs, the chaos, and for simply being someone important to me for all these years.
I hope this year gives you happiness, peace, success, good memories, and moments that make life feel lighter.
And most importantly…
I hope we stay together/stay in contact for a very, very long time.

Happy Birthday 🩷✨
-Tanishka giri`;

    function startTypingLetter() {

        let i = 0;
        typedText.innerHTML = "";

        const interval = setInterval(() => {

            typedText.innerHTML +=
                letterText[i] === "\n" ? "<br>" : letterText[i];

            i++;

            if (i >= letterText.length) {
                clearInterval(interval);

                setTimeout(() => {
                    nextBtn.style.display = "block";
                }, 600);
            }

        }, 75);
    }

    nextBtn.addEventListener("click", function () {

    let fadeAudio = setInterval(() => {

        if (bgm.volume > 0.02) {

            bgm.volume -= 0.02;

        } else {

            clearInterval(fadeAudio);

            bgm.pause();

            window.location.href = "final.html";
        }
    
    }, 100);

});

};