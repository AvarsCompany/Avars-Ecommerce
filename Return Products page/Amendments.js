// Tiny constellation background (خفيف) — updated to be DPR-aware & responsive
const c = document.getElementById('stars');
if (c) {
  const ctx = c.getContext('2d');
  let width = 0, height = 0, dpr = 1;
  let resizeTimer = 0;

  function fit() {
    const newW = Math.max(1, window.innerWidth || document.documentElement.clientWidth);
    const newH = Math.max(1, window.innerHeight || document.documentElement.clientHeight);
    const newDpr = Math.max(1, window.devicePixelRatio || 1);

    // first time: init
    if (width === 0 || height === 0) {
      width = newW; height = newH; dpr = newDpr;
      c.style.width = width + 'px';
      c.style.height = height + 'px';
      c.width = Math.round(width * dpr);
      c.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    } else if (newW === width && newH === height && newDpr === dpr) {
      return;
    } else {
      const scaleX = newW / width, scaleY = newH / height;
      width = newW; height = newH; dpr = newDpr;
      c.style.width = width + 'px';
      c.style.height = height + 'px';
      c.width = Math.round(width * dpr);
      c.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // scale existing stars positions if already created
      if (Array.isArray(stars)) {
        for (const s of stars) {
          s.x *= scaleX;
          s.y *= scaleY;
        }
      }
    }
  }
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(fit, 80); });
  window.addEventListener('orientationchange', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(fit, 80); });
  fit();

  // create/maintain stars array (reuse variable name used below)
  const N = 90;
  const stars = [];
  for (let i = 0; i < N; i++) {
    stars.push({ x: Math.random() * width, y: Math.random() * height, r: Math.random() * 1.4 + .2, v: (Math.random() * .12 + .04) });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#fff";
    for (const s of stars) {
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      s.y += s.v; if (s.y > height) { s.y = 0; s.x = Math.random() * width; }
    }
    // خطوط خفيفة جدًا
    ctx.lineWidth = .4;
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const dx = stars[i].x - stars[j].x, dy = stars[i].y - stars[j].y;
        const d = Math.hypot(dx, dy); if (d < 90) {
          ctx.strokeStyle = `rgba(255,255,255,${.08 * (1 - d / 90)})`;
          ctx.beginPath(); ctx.moveTo(stars[i].x, stars[i].y); ctx.lineTo(stars[j].x, stars[j].y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// UI: تتبّع الحالة + تأكيد الإرجاع (ديمو)
const btnTrack = document.getElementById('btnTrack');
const timeline = document.querySelector('.timeline');
btnTrack?.addEventListener('click', ()=>{
  const steps = [...timeline.querySelectorAll('li')];
  const idx = steps.findIndex(li=>!li.classList.contains('done'));
  if (idx>=0){ steps[idx].classList.add('done'); }
});

document.getElementById('btnSubmit')?.addEventListener('click', ()=>{
  const anyChecked = !!document.querySelector('.chk-item:checked');
  const reason = document.getElementById('reason')?.value;
  if (!anyChecked){ alert('Select at least one item.'); return; }
  if (!reason){ alert('Choose a reason for return.'); return; }
  alert('Return created! A label will be generated.');
});



