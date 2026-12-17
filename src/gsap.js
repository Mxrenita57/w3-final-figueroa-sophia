import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import barba from "@barba/core";
import clickSoundUrl from "./assets/audio/click.mp3";

gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(DrawSVGPlugin);

// MUSIQUE
const musique = document.querySelector("#musique");
const musicCheckbox = document.querySelector("#musicCheckbox");

if (musique && musicCheckbox) {
  musicCheckbox.addEventListener("change", async () => {
    if (musicCheckbox.checked) {
      try {
        await musique.play();
      } catch (error) {
        console.log("Impossible de lancer la musique :", error);
        musicCheckbox.checked = false;
      }
    } else {
      musique.pause();
    }
  });
}

// SON DE click SUR LES LIENS DE NAVIGATION
document.addEventListener("click", (event) => {
  const lien = event.target.closest("a[data-navlink]");

  if (!lien) return;

  const clickSound = new Audio(clickSoundUrl);
  clickSound.volume = 1;
  clickSound.play().catch((error) => {
    console.log("Erreur lors de la lecture du son :", error);
  });
});

export function gsapAnimations() {


function animateNiveau({
  section,
  partieUn,
  partieDeux,
  image,
  description,
  city
}) {

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 50%",
      end: "+=700",
      scrub: 1,
      pin: true,
      markers: false,
    }
  });

  // 1. Séparation des deux lignes
  tl.to(partieUn, {
    y: -110,
    duration: 1,
    ease: "none",
  }, 0);

  tl.to(partieDeux, {
    y: 110,
    duration: 1,
    ease: "none",
  }, 0);
  

  const split = SplitText.create(description, {
    type: "words"
  });

  tl.from(split.words, {
    opacity: 0,
    y: 20,
    duration: 1.7,
    ease: "back.out(2)",
    stagger: 0.05,
  }, 1);

  return tl;
}

animateNiveau({
    section: ".niveauUn",
    partieUn: ".nPartieUn",
    partieDeux: ".nPartieDeux",
    image: ".nImage",
    description: ".nUnDesc",
    city: ".city"
  });

  animateNiveau({
    section: ".niveauDeux",
    partieUn: ".nDeuxPartieUn",
    partieDeux: ".nDeuxPartieDeux",
    image: ".nDeuxImage",
    description: ".nDeuxDesc",
    city: ".cityDeux"
  });

  animateNiveau({
    section: ".niveauTrois",
    partieUn: ".nTroisPartieUn",
    partieDeux: ".nTroisPartieDeux",
    image: ".nTroisImage",
    description: ".nTroisDesc",
    city: ".cityTrois"
  });

gsap.fromTo(".lancement", {
  scale: 0.5,
},
{
  scale: 1,
  duration: 1,
  ease: "circ.inOut",

  scrollTrigger: {
    trigger: ".lancement", // la section lancement va être déclenchée
    start: "top 80%", //quand lancement atteint 80% du viewport
    toggleActions: "play none none reverse",
    markers: false,
  },
});


let tableau = SplitText.create(".aPropos", { type: "chars,words,lines" });

gsap.from(tableau.lines, {
    rotationX: -100,
    transformOrigin: "50% 50% -160px",
    opacity: 0,
    duration: 1,
    ease: "power3",
    stagger: 0.25,
  });

  let rien = SplitText.create(".aRien", { type: "words" });

  console.log(document.querySelector(".aRien"));
gsap.from(rien.words, {
    y: -100,
    opacity: 0,
    duration: 1,
    ease: "back.out(2)",
    stagger: 0.05,
  });
  
  function animateSVG(svg) {
  if (svg) {
    gsap.fromTo(svg + " path",
      {
        drawSVG: "0%",
      },
      {
        drawSVG: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: svg,
          start: "center 66%",
          end: "center 33%",
          scrub: 1,
          markers: false,
        },
      }
    );
    }
  }

  animateSVG(".city");
animateSVG(".metro");
animateSVG(".toit");



}



