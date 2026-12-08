document.addEventListener("DOMContentLoaded", () => {
  const floatingImages = document.querySelectorAll(".floating-image");

  floatingImages.forEach((img) => {
    img.animate(
      [
        { transform: "translateY(0px)" },
        { transform: "translateY(-15px)" },
        { transform: "translateY(0px)" }
      ],
      {
        duration: 2500,
        iterations: Infinity,
        easing: "ease-in-out"
      }
    );
  });

const music = document.querySelector("#bg-music");
  if (music) {
    setupBackgroundMusic(music);
  }
});

function setupBackgroundMusic(audioElement) {
  const interactionEvents = ["click", "keydown", "touchstart"];

  const startMusic = () => {
    audioElement.play()
      .then(() => {
        interactionEvents.forEach((event) => {
          document.removeEventListener(event, startMusic);
        });
      })
      .catch(() => {
        console.log("Playback waiting for user interaction.");
      });
  };

  startMusic();
  interactionEvents.forEach((event) => {
    document.addEventListener(event, startMusic);
  });
}