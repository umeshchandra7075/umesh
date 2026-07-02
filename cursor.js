/* =========================================================
   CURSOR GLOW + TRAIL
   Adds a soft glow that follows the mouse plus a sparkling
   particle trail rendered on a full-screen canvas.
========================================================= */
(function(){
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  if (isTouch) return; // skip custom cursor on touch devices

  const glow = document.querySelector('.cursor-glow');
  const canvas = document.getElementById('cursor-trail-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = window.innerWidth;
  let height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;

  window.addEventListener('resize', () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  });

  let mouseX = width / 2;
  let mouseY = height / 2;
  let trail = [];
  const MAX_TRAIL = 18;
  const colors = ['#f4c869', '#ff8fb1', '#ffe9b8', '#a06cf5'];

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (glow) {
      glow.style.left = mouseX + 'px';
      glow.style.top = mouseY + 'px';
      glow.style.opacity = '1';
    }

    trail.push({
      x: mouseX,
      y: mouseY,
      life: 1,
      size: Math.random() * 3 + 2,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
    if (trail.length > MAX_TRAIL) trail.shift();
  });

  window.addEventListener('mouseleave', () => {
    if (glow) glow.style.opacity = '0';
  });

  function render() {
    ctx.clearRect(0, 0, width, height);
    trail.forEach((p) => {
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fill();
      p.life -= 0.045;
    });
    trail = trail.filter((p) => p.life > 0);
    ctx.globalAlpha = 1;
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
})();
