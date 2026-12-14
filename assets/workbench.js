const workbench = document.querySelector("[data-workbench]");
const canTilt = matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

function resetTilt() {
  for (const property of ["--bench-x", "--bench-y", "--bench-lift"]) {
    workbench.style.removeProperty(property);
  }
}

if (workbench) {
  workbench.addEventListener("pointermove", (event) => {
    if (!canTilt.matches || event.pointerType !== "mouse") return;
    const bounds = workbench.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    workbench.style.setProperty("--bench-x", `${24 - 20 * y}deg`);
    workbench.style.setProperty("--bench-y", `${-17 + 22 * x}deg`);
    workbench.style.setProperty("--bench-lift", "-5px");
  });
  workbench.addEventListener("pointerleave", resetTilt);
  canTilt.addEventListener("change", resetTilt);
}
