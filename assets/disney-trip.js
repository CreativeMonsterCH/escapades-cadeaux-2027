const road = document.getElementById("route-provence");
const tracedRoad = document.getElementById("route-progress");
const car = document.getElementById("route-car");
const play = document.getElementById("route-play");
const status = document.getElementById("route-status");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const distance = road.getTotalLength();
const duration = 7600;

let elapsed = 0;
let startedAt = 0;
let frame = null;

function draw(position) {
  const traveled = distance * position;
  const point = road.getPointAtLength(traveled);
  car.setAttribute("transform", `translate(${point.x} ${point.y})`);
  tracedRoad.style.strokeDashoffset = distance - traveled;
  tracedRoad.toggleAttribute("hidden", position === 0);
}

function arrive() {
  draw(1);
  frame = null;
  play.textContent = "Rejouer le trajet";
  status.textContent = "Arrivée à Villages Nature Paris";
}

function tick(now) {
  elapsed = Math.min(duration, now - startedAt);
  if (elapsed === duration) {
    arrive();
    return;
  }
  draw(elapsed / duration);
  frame = requestAnimationFrame(tick);
}

tracedRoad.style.strokeDasharray = `${distance} ${distance}`;
draw(0);
play.hidden = false;
play.addEventListener("click", () => {
  if (frame !== null) {
    cancelAnimationFrame(frame);
    frame = null;
    play.textContent = "Reprendre le trajet";
    status.textContent = "Trajet en pause";
    return;
  }
  if (elapsed === duration) elapsed = 0;
  if (reduceMotion.matches) {
    elapsed = duration;
    arrive();
    return;
  }
  startedAt = performance.now() - elapsed;
  draw(elapsed / duration);
  play.textContent = "Mettre en pause";
  status.textContent = "En route vers Villages Nature Paris";
  frame = requestAnimationFrame(tick);
});

reduceMotion.addEventListener("change", (event) => {
  if (event.matches && frame !== null) {
    cancelAnimationFrame(frame);
    elapsed = duration;
    arrive();
  }
});
