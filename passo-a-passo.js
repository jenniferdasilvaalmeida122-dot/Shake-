class PassoAPassoBonus extends HTMLElement {
  connectedCallback() {
    const track = this.querySelector(".shake-steps-track");
    if (!track || this.limpar) return;

    const cards = [...track.children];
    const movimentoReduzido = matchMedia("(prefers-reduced-motion: reduce)");
    const controls = document.createElement("div");
    controls.className = "shake-steps-controls";
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    let current = 0;
    let visible = false;
    let paused = movimentoReduzido.matches;
    let timer;

    const update = () => {
      const edge = track.getBoundingClientRect().left + 8;
      const distances = cards.map(card => Math.abs(card.getBoundingClientRect().left - edge));
      current = distances.indexOf(Math.min(...distances));
      dots.forEach((dot, index) => dot.setAttribute("aria-current", String(index === current)));
    };

    const show = index => {
      const left = track.scrollLeft + cards[index].getBoundingClientRect().left - track.getBoundingClientRect().left - 8;
      track.scrollTo({ left, behavior: movimentoReduzido.matches || index === 0 && current === cards.length - 1 ? "instant" : "smooth" });
    };

    const schedule = (delay = 5200) => {
      clearTimeout(timer);
      if (!visible || paused || document.hidden || track.matches(":focus-within")) return;
      timer = setTimeout(() => {
        show((current + 1) % cards.length);
        schedule();
      }, delay);
    };

    const dots = cards.map((_, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.step = String(index + 1);
      button.setAttribute("aria-label", "Mostrar card " + (index + 1));
      button.addEventListener("click", () => {
        show(index);
        schedule(7500);
      }, options);
      controls.append(button);
      return button;
    });

    const toggle = document.createElement("button");
    toggle.type = "button";
    const updateToggle = () => {
      toggle.textContent = paused ? "▶" : "Ⅱ";
      toggle.setAttribute("aria-label", paused ? "Ativar passagem automática" : "Pausar passagem automática");
    };
    updateToggle();
    toggle.addEventListener("click", () => {
      paused = !paused;
      updateToggle();
      schedule();
    }, options);
    controls.append(toggle);
    this.append(controls);
    update();

    track.addEventListener("scroll", update, { ...options, passive: true });
    track.addEventListener("pointerdown", () => clearTimeout(timer), options);
    window.addEventListener("pointerup", () => schedule(7500), options);
    window.addEventListener("pointercancel", () => schedule(7500), options);
    track.addEventListener("focusin", () => clearTimeout(timer), options);
    track.addEventListener("focusout", () => schedule(), options);
    document.addEventListener("visibilitychange", () => schedule(), options);
    movimentoReduzido.addEventListener("change", event => {
      paused = event.matches;
      updateToggle();
      schedule();
    }, options);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(track);
    this.limpar = () => {
      clearTimeout(timer);
      observer.disconnect();
      listeners.abort();
      controls.remove();
      this.limpar = null;
    };
  }

  disconnectedCallback() {
    this.limpar?.();
  }
}

window.addEventListener("load", () => {
  customElements.define("shake-bonus-steps", PassoAPassoBonus);
}, { once: true });
