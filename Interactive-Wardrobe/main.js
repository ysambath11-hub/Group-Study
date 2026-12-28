const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function smooth(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

const items = [...document.querySelectorAll(".hanger")].map((el) => ({
  el,
  front: el.querySelector(".front"),
  side: el.querySelector(".side"),
  p: 0,      // progress: 0 = front, 1 = side/back
  pv: 0,     // velocity
  target: 0,
}));

// ចុច ឬ Hover ដើម្បីប្តូររូបភាព
items.forEach((it) => {
  it.el.addEventListener("mouseenter", () => (it.target = 1));
  it.el.addEventListener("mouseleave", () => (it.target = 0));
  it.el.addEventListener("click", () => {
    it.target = it.target === 1 ? 0 : 1;
  });
});

function turn(it, target) {
  it.pv = (it.pv + (target - it.p) * 0.08) * 0.72;
  it.p += it.pv;

  const e = clamp(it.p, 0, 1);
  const fade = smooth(0.18, 0.72, e);

  it.side.style.transform = `rotateY(${e * 75}deg)`;
  it.side.style.opacity = fade;

  it.front.style.transform = `rotateY(${(1 - e) * -75}deg)`;
  it.front.style.opacity = 1 - fade;
}

function loop() {
  for (const it of items) {
    turn(it, it.target);
  }
  requestAnimationFrame(loop);
}

loop();