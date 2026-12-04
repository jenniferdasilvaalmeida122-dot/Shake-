(() => {
  const toast = document.getElementById("shake-offer-toast");
  const pricing = document.getElementById("pricing");
  if (!toast || !pricing) return;

  const priceLabel = toast.querySelector(".shake-offer-toast-price");
  const close = toast.querySelector("button");
  let timer;

  function hide() {
    window.clearTimeout(timer);
    toast.hidden = true;
  }

  close.addEventListener("click", () => {
    hide();
    pricing.setAttribute("tabindex", "-1");
    pricing.focus({ preventScroll: true });
  });

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    const price = pricing.querySelector(".shake-offer-total")?.textContent.trim();
    if (!price) return;

    priceLabel.textContent = price;
    const banner = document.querySelector("#main .st-bf");
    const offset = banner ? Math.max(0, banner.getBoundingClientRect().bottom) : 0;
    toast.style.setProperty("--offer-toast-offset", offset + "px");
    toast.hidden = false;
    observer.disconnect();
    timer = window.setTimeout(() => {
      if (!toast.contains(document.activeElement) && !toast.matches(":hover")) hide();
    }, 6500);
  }, { rootMargin: "-10% 0px -20% 0px" });

  observer.observe(pricing);
})();
