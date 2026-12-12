const intro = document.getElementById("intro");
const letterPage = document.getElementById("letterPage");
const questionPage = document.getElementById("questionPage");
const memoryPage = document.getElementById("memoryPage");

const envelope = document.getElementById("envelope");
const music = document.getElementById("backgroundMusic");

const openButton = document.getElementById("openButton");
const nextButton = document.getElementById("nextButton");
const memoryButton = document.getElementById("memoryButton");


// PAGE TRANSITION FUNCTION

function showPage(page) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  page.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// OPEN ENVELOPE + START MUSIC

openButton.addEventListener("click", async () => {

  envelope.classList.add("open");

  // Start the song after the user's tap
  try {
    await music.play();
  } catch (error) {
    console.log("Music playback needs user interaction.");
  }

  openButton.disabled = true;

  setTimeout(() => {
    showPage(letterPage);
    animateLetter();
  }, 1300);

});


// LETTER ANIMATION

function animateLetter() {

  const paragraphs = document.querySelectorAll(
    ".letter-content p"
  );

  paragraphs.forEach((paragraph, index) => {

    paragraph.style.opacity = "0";

    paragraph.style.animation =
      `paragraphAppear 0.9s ease ${index * 0.12}s forwards`;

  });

}


// NEXT PAGE

nextButton.addEventListener("click", () => {

  showPage(questionPage);

});


// REVEAL THE CHILDHOOD MEMORY

memoryButton.addEventListener("click", () => {

  showPage(memoryPage);

  startLilyShower();

});


// LILY PETAL SHOWER

function createLilyPetal() {

  const container = document.getElementById("lilyContainer");

  const petal = document.createElement("span");

  const flowers = ["❀", "✿", "✧", "❁", "♡"];

  petal.classList.add("lily-petal");

  petal.innerHTML =
    flowers[Math.floor(Math.random() * flowers.length)];

  petal.style.left = Math.random() * 100 + "%";

  petal.style.fontSize =
    (Math.random() * 17 + 13) + "px";

  petal.style.animationDuration =
    (Math.random() * 5 + 5) + "s";

  petal.style.animationDelay =
    (Math.random() * 1.5) + "s";

  container.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 12000);

}


let lilyInterval;

function startLilyShower() {

  // A gentle initial shower
  for (let i = 0; i < 25; i++) {

    setTimeout(() => {
      createLilyPetal();
    }, i * 130);

  }

  // Continue the gentle falling petals
  if (!lilyInterval) {

    lilyInterval = setInterval(() => {
      createLilyPetal();
    }, 450);

  }

}


// SUBTLE BACKGROUND FLOWERS

function createBackgroundFlowers() {

  const container =
    document.getElementById("backgroundPetals");

  for (let i = 0; i < 12; i++) {

    const flower = document.createElement("span");

    flower.classList.add("bg-petal");

    flower.innerHTML = "✿";

    flower.style.left = Math.random() * 100 + "%";

    flower.style.top = Math.random() * 100 + "%";

    flower.style.fontSize =
      (Math.random() * 15 + 10) + "px";

    flower.style.animationDelay =
      Math.random() * 5 + "s";

    container.appendChild(flower);

  }

}

createBackgroundFlowers();


// KEEP THE MUSIC PLAYING WHEN CHANGING PAGES

music.volume = 0.35;