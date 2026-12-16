if (
  "IntersectionObserver" in window
  && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const sections = Array.from(document.querySelectorAll("main > .section"));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -32px 0px"
  });

  sections.forEach((section, index) => {
    section.classList.add("scroll-reveal");
    section.style.setProperty("--scroll-reveal-delay", `${index * 80}ms`);
    revealObserver.observe(section);
  });
}
