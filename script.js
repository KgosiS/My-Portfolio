const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.querySelector(".menu-toggle-label").textContent = isOpen ? "Close" : "Menu";
  siteNav.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const portrait = document.querySelector(".portrait-frame");
const portraitImage = portrait.querySelector(".portrait-image");
portraitImage.addEventListener("load", () => {
  portrait.classList.add("has-image");
  portraitImage.hidden = false;
});
portraitImage.addEventListener("error", () => {
  portraitImage.hidden = true;
});
if (portraitImage.complete && portraitImage.naturalWidth > 0) {
  portrait.classList.add("has-image");
  portraitImage.hidden = false;
}

const hackathon = document.querySelector(".award-photo-wrap");
const hackathonImage = hackathon.querySelector(".hackathon-image");
hackathonImage.addEventListener("load", () => {
  hackathon.classList.add("has-image");
  hackathonImage.hidden = false;
});
hackathonImage.addEventListener("error", () => {
  hackathonImage.hidden = true;
});
if (hackathonImage.complete && hackathonImage.naturalWidth > 0) {
  hackathon.classList.add("has-image");
  hackathonImage.hidden = false;
}

const videoCard = document.querySelector("[data-video-card]");
const video = videoCard.querySelector("video");
videoCard.querySelector(".play-button").addEventListener("click", async () => {
  video.hidden = false;
  videoCard.querySelector("[data-video-poster]").hidden = true;
  try {
    await video.play();
  } catch (error) {
    video.hidden = true;
    videoCard.querySelector("[data-video-poster]").hidden = false;
    if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
      console.error("Could not play the LearnZA presentation video.", error);
    }
    if (video.error) {
      videoCard.querySelector(".media-note").textContent = "ADD YOUR VIDEO: assets/learnza-finalist.mp4";
    }
  }
});
video.addEventListener("error", () => {
  video.hidden = true;
  videoCard.querySelector("[data-video-poster]").hidden = false;
  videoCard.querySelector(".media-note").textContent = "ADD YOUR VIDEO: assets/learnza-finalist.mp4";
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".award, .project, .experience, .education-primary, .education-secondary, .skill-group").forEach((element) => {
    element.setAttribute("data-reveal", "");
    revealObserver.observe(element);
  });
}
