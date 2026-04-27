const container = document.getElementById('container');
const text = document.getElementById('text');

/**
 * Breathing animation configuration.
 * totalTime: The duration of one full breath cycle (breathe in + hold + breathe out).
 * breatheTime: The duration of the inhale and exhale phases.
 * holdTime: The duration of the breath-hold phase.
 */
const totalTime = 7500;
const breatheTime = (totalTime / 5) * 2; // 3000ms
const holdTime = totalTime / 5; // 1500ms

/**
 * Executes the breath animation cycle.
 */
const breathAnimation = () => {
  text.innerText = 'Breathe In!';
  container.className = 'container grow';

  setTimeout(() => {
    text.innerText = 'Hold';

    setTimeout(() => {
      text.innerText = 'Breathe Out!';
      container.className = 'container shrink';
    }, holdTime);
  }, breatheTime);
};

// Initial call
breathAnimation();

// Loop the animation
setInterval(breathAnimation, totalTime);
