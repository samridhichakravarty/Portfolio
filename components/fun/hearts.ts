// A small burst of hearts where someone sends, books or collects.
export function burstHearts(x: number, y: number) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("calm")) return;
  for (let i = 0; i < 12; i++) {
    const heart = document.createElement("img");
    heart.src = "/media/sticker-heart.webp";
    heart.alt = "";
    heart.className = "burst-heart";
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    document.body.append(heart);
    const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.4;
    const reach = 60 + Math.random() * 90;
    heart
      .animate(
        [
          { transform: "translate(0, 0) scale(0.3) rotate(0deg)", opacity: 1 },
          {
            transform: `translate(${Math.cos(angle) * reach}px, ${Math.sin(angle) * reach - 40}px) scale(${0.7 + Math.random() * 0.6}) rotate(${Math.random() * 90 - 45}deg)`,
            opacity: 0,
          },
        ],
        { duration: 800 + Math.random() * 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      )
      .finished.finally(() => heart.remove());
  }
}
