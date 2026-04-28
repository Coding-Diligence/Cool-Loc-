import confetti from "canvas-confetti";

function spreadConfettis() {
  /* Spread confettis on the screen
    * @return {void}
   */
  confetti({
    particleCount: 200,
    spread: 400,
    origin: { y: 0.5 }
  });
}

export default spreadConfettis;
