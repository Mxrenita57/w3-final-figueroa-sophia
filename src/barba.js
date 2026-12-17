
import barba from "@barba/core";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsapAnimations } from "./gsap.js";

gsap.registerPlugin(ScrollTrigger);

// Indicateur de la page active
function updateActiveLink(namespace) {
  document.querySelectorAll(".navbar a[data-navlink]").forEach((lien) => {
    const estActif = lien.dataset.navlink === namespace;

    lien.classList.toggle("page-active", estActif);

    if (estActif) {
      lien.setAttribute("aria-current", "page");
    } else {
      lien.removeAttribute("aria-current");
    }
  });
}

// Initialisation de la page actuelle
const pageActuelle = document.querySelector('[data-barba="container"]');

if (pageActuelle) {
  updateActiveLink(pageActuelle.dataset.barbaNamespace);
}

// Animations initiales
gsapAnimations();

console.log("Barba.js est chargé");

barba.hooks.before(() => {
  console.log("Barba intercepte la navigation !");
});

// Une seule initialisation de Barba
barba.init({
  transitions: [
    {
      name: "transition-fade",

      leave(data) {
        return gsap.to(data.current.container, {
          opacity: 0,
          duration: 0.4,
        });
      },

      enter(data) {
        window.scrollTo(0, 0);

        return gsap.from(data.next.container, {
          opacity: 0,
          duration: 0.4,
        });
      },

      after(data) {
        ScrollTrigger.killAll();

        gsapAnimations();

        ScrollTrigger.refresh();

        // Actualiser l'indicateur de navigation
        updateActiveLink(data.next.namespace);
      },
    },
  ],
});
