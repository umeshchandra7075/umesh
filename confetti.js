/* =========================================================
   CONFETTI
   Lightweight canvas confetti burst, exposed as
   window.Confetti.burst(options)
========================================================= */
(function(){
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  function resize(){
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['#f4c869', '#ff8fb1', '#ff5c8a', '#a06cf5', '#4ecdc4', '#ffe9b8'];

  let pieces = [];
  let running = false;

  function makePiece(x, y){
    return {
      x, y,
      vx: (Math.random() - 0.5) * 10,
      vy: Math.random() * -12 - 4,
      size: Math.random() * 8 + 4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 12,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
      gravity: 0.28 + Math.random() * 0.12,
      drag: 0.994,
      life: 1
    };
  }

  function burst(opts = {}){
    const count = opts.count ?? 140;
    const x = opts.x ?? width / 2;
    const y = opts.y ?? height / 2;
    for (let i = 0; i < count; i++){
      pieces.push(makePiece(x, y));
    }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }

  function rain(opts = {}){
    // continuous light confetti falling from the top
    const duration = opts.duration ?? 4000;
    const start = performance.now();
    function drop(){
      if (performance.now() - start > duration) return;
      for (let i = 0; i < 3; i++){
        const p = makePiece(Math.random() * width, -20);
        p.vy = Math.random() * 2 + 1;
        pieces.push(p);
      }
      requestAnimationFrame(drop);
    }
    drop();
    if (!running) { running = true; requestAnimationFrame(tick); }
  }

  function tick(){
    ctx.clearRect(0, 0, width, height);
    pieces.forEach(p => {
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      if (p.y > height + 30) p.life = 0;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      if (p.shape === 'rect'){
        ctx.fillRect(-p.size/2, -p.size/4, p.size, p.size/2);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size/2, 0, Math.PI*2);
        ctx.fill();
      }
      ctx.restore();
    });

    pieces = pieces.filter(p => p.life > 0 && p.y < height + 40);

    if (pieces.length > 0){
      requestAnimationFrame(tick);
    } else {
      running = false;
      ctx.clearRect(0, 0, width, height);
    }
  }

  window.Confetti = { burst, rain };
})();
