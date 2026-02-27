export function animateOnScroll(node, options = {}) {
  const { delay = 0, duration = 800, y = 40, x = 0, scale = 1, stagger = 0 } = options;

  const children = node.querySelectorAll('[data-animate]');
  const targets = children.length > 0 ? [...children] : [node];

  targets.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    el.style.transition = `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay + i * stagger}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay + i * stagger}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          targets.forEach((el) => {
            el.style.opacity = '1';
            el.style.transform = 'translate(0, 0) scale(1)';
          });
          observer.disconnect();
        }
      });
    },
    { threshold: 0.1 }
  );

  observer.observe(node);

  return {
    destroy() {
      observer.disconnect();
    },
  };
}
