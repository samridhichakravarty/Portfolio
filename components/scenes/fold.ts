import gsap from "gsap";

/*
  The note folds in three, slips into its envelope, gets sealed and settles onto a paper plane.
  With fly on, the plane then carries it off. Without it, the timeline can be scrubbed by scrolling.
*/
export function fold(root: HTMLElement, { fly = false } = {}) {
  const one = (s: string) => root.querySelector(s)!;
  const all = (s: string) => root.querySelectorAll(s);
  const [top, low, flap] = [one(".mailer-top"), one(".mailer-low"), one(".mailer-flap")];

  gsap.set([top, low, flap], { transformPerspective: 700 });
  gsap.set(flap, { rotationX: 180 });

  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  tl.from(all(".mailer-letter i"), { scaleX: 0, transformOrigin: "left center", stagger: 0.05, duration: 0.25 })
    .to(low, { rotationX: 178, duration: 0.45 })
    .to(all(".mailer-low i"), { autoAlpha: 0, duration: 0.2 }, "<")
    .to(top, { rotationX: -178, duration: 0.45 }, "-=0.1")
    .to(all(".mailer-top i"), { autoAlpha: 0, duration: 0.2 }, "<")
    .to(one(".mailer-letter"), { y: 170, duration: 0.5 })
    .to(flap, { rotationX: 0, duration: 0.45 })
    .set(flap, { zIndex: 5 }, "-=0.2")
    .fromTo(one(".mailer-seal"), { scale: 0, rotation: -40 }, { scale: 1, rotation: 0, ease: "back.out(2.6)", duration: 0.4 })
    .from(all(".mailer-craft"), { x: -90, autoAlpha: 0, ease: "power2.out", duration: 0.45 });
  if (fly) tl.to(root, { x: 460, y: -300, rotation: -16, scale: 0.55, autoAlpha: 0, ease: "power2.in", duration: 0.9 }, "+=0.2");
  return tl;
}
