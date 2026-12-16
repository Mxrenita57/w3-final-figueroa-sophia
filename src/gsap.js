import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrollTrigger);

export function gsapAnimations() {

// Animation du titre
gsap.from(".n", {
  scrollTrigger: ".n", // start animation when ".box" enters the viewport
  x: -500,
});
}