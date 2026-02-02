const answers_no = [
    "Nej",
    "Är du säker?",
    "Är du verkligen säker?",
    "Varför? :(",
    "Vill du inte ge mig en chans?",
    "Tänk efter en gång till",
    "Snälla…",
    "Det här gör ont i hjärtat",
    "Sista chansen!",
    "Okej… nu blir jag ledsen",
    "Varför gör du så här?",
    "mmmmpleaseeee",
    "Jag ber dig…",
    "Vi kan börja om :)"
];

let language = "swedish";
let i = 1;
let size = 50;
let clicks = 0;

const no_button = document.getElementById("no-button");
const yes_button = document.getElementById("yes-button");

no_button.addEventListener("click", () => {
    let banner = document.getElementById("banner");
    let banner1 = document.getElementById("banner1");
    let banner2 = document.getElementById("banner2");

    if (clicks === 0) {
        banner.src = "no.gif";
        banner2.src = "nej_bild2.jpg";
        banner1.src = "nej_bild1.jpg";
        refreshBanner();
    }

    clicks++;

    // Gör Ja-knappen större
    const sizes = [40, 50, 30, 35, 45];
    const random = Math.floor(Math.random() * sizes.length);
    size += sizes[random];
    yes_button.style.height = `${size}px`;
    yes_button.style.width = `${size}px`;

    // Ändra Nej-text
    if (i < answers_no.length - 1) {
        no_button.innerHTML = answers_no[i];
        i++;
    } else {
        alert(answers_no[i]);
        i = 1;
        no_button.innerHTML = answers_no[0];
        yes_button.innerHTML = "Ja";
        yes_button.style.height = "50px";
        yes_button.style.width = "50px";
        size = 50;
    }
});

yes_button.addEventListener("click", () => {
    let banner = document.getElementById("banner");
    let banner1 = document.getElementById("banner1");
    let banner2 = document.getElementById("banner2");
    banner.src = "yes.gif";
    banner2.src = "ja_bild1.jpg";
    banner1.src = "ja_bild2.jpg";
    refreshBanner();

    document.querySelector(".buttons").style.display = "none";
    document.querySelector(".message").style.display = "block";
});

function refreshBanner() {
    let banner = document.getElementById("banner");
    let src = banner.src;
    banner.src = "";
    banner.src = src;
}
