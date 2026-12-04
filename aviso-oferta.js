(() => {
  const toast = document.getElementById("shake-offer-toast");
  const pricing = document.getElementById("pricing");
  if (!toast || !pricing) return;

  const message = toast.querySelector(".shake-offer-toast-message");
  const close = toast.querySelector("button");
  let dismissTimer;
  let nextTimer;

  function hide() {
    window.clearTimeout(dismissTimer);
    toast.hidden = true;
  }

  function offerMessage(index) {
    if (index === 1) return "360 receitas hipercalóricas caseiras";
    const price = pricing.querySelector(".shake-offer-total")?.textContent.trim();
    return price ? price + " em pagamento único" : "Conheça a oferta da Bomba Caseira";
  }

  function show(index) {
    if (document.visibilityState === "hidden" || document.querySelector(".bomba-chat-panel:not([hidden])")) {
      nextTimer = window.setTimeout(() => show(index), 10000);
      return;
    }

    const banner = document.querySelector("#main .st-bf");
    const offset = banner ? Math.max(0, banner.getBoundingClientRect().bottom) : 0;
    toast.style.setProperty("--offer-toast-offset", offset + "px");
    message.textContent = offerMessage(index);
    toast.hidden = false;
    dismissTimer = window.setTimeout(hide, 4700);
    if (index === 0) nextTimer = window.setTimeout(() => show(1), 65000);
  }

  close.addEventListener("click", () => {
    hide();
    window.clearTimeout(nextTimer);
  });
  nextTimer = window.setTimeout(() => show(0), 18000);
})();
