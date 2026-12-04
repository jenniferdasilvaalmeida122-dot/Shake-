(() => {
  const toast = document.getElementById("shake-offer-toast");
  if (!toast) return;

  const purchases = [
    ["Juliana M.", "Campinas, SP"],
    ["Camila R.", "Goiânia, GO"],
    ["Amanda O.", "PR"],
    ["Mariana C.", "MG"],
    ["Beatriz S.", "PE"],
    ["Larissa A.", "CE"],
    ["Gabriela R.", "SC"],
    ["Letícia S.", "BA"],
    ["Fernanda L.", "SP"],
    ["Bruna C.", "DF"],
  ];
  const firstPurchase = Math.floor(Math.random() * purchases.length);
  const buyer = toast.querySelector(".shake-offer-toast-buyer");
  const place = toast.querySelector(".shake-offer-toast-place");
  const close = toast.querySelector("button");
  let dismissTimer;
  let nextTimer;

  function hide() {
    window.clearTimeout(dismissTimer);
    toast.hidden = true;
  }

  function show(index) {
    if (document.visibilityState === "hidden" || document.querySelector(".bomba-chat-panel:not([hidden])")) {
      nextTimer = window.setTimeout(() => show(index), 10000);
      return;
    }

    const banner = document.querySelector("#main .st-bf");
    const offset = banner ? Math.max(0, banner.getBoundingClientRect().bottom) : 0;
    toast.style.setProperty("--offer-toast-offset", offset + "px");
    const [name, location] = purchases[(firstPurchase + index) % purchases.length];
    buyer.textContent = name;
    place.textContent = location;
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
