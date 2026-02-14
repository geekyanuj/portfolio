gsap.registerPlugin(ScrollTrigger);

const container = document.querySelector(".scroll-container");
const items = gsap.utils.toArray(".image-item");
const section = document.querySelector(".portfolio");

let radius;
let totalRotation;

/* ===============================
   SETUP CYLINDER
================================ */

function setupCylinder() {
  const itemWidth = items[0].offsetWidth + 120; // include margin
  const totalItems = items.length;

  // Radius formula for circular layout
  radius = (itemWidth * totalItems) / (2 * Math.PI);

  totalRotation = 360;

  items.forEach((item, i) => {
    const angle = (360 / totalItems) * i;

    gsap.set(item, {
      position: "absolute",
      left: "50%",
      top: "50%",
      xPercent: -50,
      yPercent: -50,
      rotateY: angle,
      transformOrigin: `50% 50% ${-radius}px`
    });
  });

  gsap.set(container, {
    position: "relative",
    transformStyle: "preserve-3d",
    perspective: 2000
  });
}

/* ===============================
   SCROLL ROTATION
================================ */
function createScroll() {

  const scrollLength = window.innerHeight * items.length * 1.2;

  gsap.to(container, {
    rotateY: -360,
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "center center",   // 👈 START WHEN SECTION CENTER HITS SCREEN CENTER
      end: "+=" + scrollLength,
      scrub: 1.2,
      pin: true,
      anticipatePin: 1
    }
  });

}


setupCylinder();
createScroll();

window.addEventListener("resize", () => {
  ScrollTrigger.getAll().forEach(st => st.kill());
  setupCylinder();
  createScroll();
});
