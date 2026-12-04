(() => {
  const flows = [
    {
      id: "dificuldade_ganhar_peso",
      label: "Como muito, mas não consigo ganhar peso.",
      messages: [
        "É frustrante sentir que você come bastante e mesmo assim não vê o peso subir. 🧡",
        "Pode ser que alguns dias fiquem mais corridos e, na média da semana, você ainda consuma menos energia do que imagina.",
        "Um shake caseiro entre as refeições pode ajudar a complementar a alimentação. O guia traz combinações com ingredientes simples para você encaixar na sua rotina.",
      ],
    },
    {
      id: "volume_pernas_gluteos",
      label: "Quero ganhar volume nas pernas e no bumbum.",
      messages: [
        "Entendo! Dá vontade de saber por onde começar, principalmente quando você já se esforça no treino. 🍑",
        "Ganhar volume envolve treino de força, descanso e alimentação suficiente. O shake pode facilitar a parte da alimentação nos dias mais corridos.",
        "Na Bomba Caseira, você encontra receitas para complementar as refeições, variar os sabores e se organizar ao longo da semana.",
      ],
    },
    {
      id: "medo_ganhar_barriga",
      label: "Tenho medo de ganhar barriga.",
      messages: [
        "Faz sentido ter esse receio quando você quer ganhar massa e fica na dúvida sobre quanto comer.",
        "A distribuição do ganho varia de pessoa para pessoa. Você pode começar com uma porção que caiba na sua rotina e acompanhar como seu corpo responde ao longo das semanas.",
        "O guia traz opções de shakes e ingredientes. Assim fica mais fácil variar as combinações e ajustar o que você prepara conforme sua rotina.",
      ],
    },
    {
      id: "custo_suplementos",
      label: "Não tenho dinheiro para suplementos caros.",
      messages: [
        "Pesa no bolso mesmo, especialmente quando parece que toda dica começa com uma lista de suplementos. 🧡",
        "Banana, aveia e pasta de amendoim são exemplos de ingredientes que podem acrescentar energia a um shake caseiro.",
        "A Bomba Caseira reúne ideias que você pode preparar no liquidificador, com ingredientes de supermercado e sabores para variar.",
      ],
    },
    {
      id: "funcionamento_metodo",
      label: "Quero saber como funciona o método.",
      messages: [
        "Claro! A ideia é ter receitas à mão para aqueles dias em que falta tempo ou você fica sem saber o que preparar.",
        "Você escolhe uma receita do guia, separa os ingredientes e prepara o shake para complementar sua alimentação, por exemplo, no lanche.",
        "A Bomba Caseira reúne receitas, ideias de planejamento e quatro bônus. Quer conferir tudo o que vem na oferta?",
      ],
    },
  ];

  const chat = document.getElementById("bomba-chat");
  if (!chat) return;

  const panel = chat.querySelector(".bomba-chat-panel");
  const launcher = chat.querySelector(".bomba-chat-launcher");
  const nudge = chat.querySelector(".bomba-chat-nudge");
  const closeButton = chat.querySelector(".bomba-chat-close");
  const body = chat.querySelector(".bomba-chat-body");
  const log = chat.querySelector(".bomba-chat-log");
  const typing = chat.querySelector(".bomba-chat-typing");
  const actions = chat.querySelector(".bomba-chat-actions");
  const greeting = "Oii! Me conta, qual é a sua maior dificuldade hoje?";
  let opened = false;
  let canShowNudge = false;
  let placementPending = false;

  function track(event, details = {}) {
    const consent = window.Cookiebot?.consent;
    if (consent && consent.statistics !== true) return;
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, ...details });
  }

  function scrollToLatest() {
    body.scrollTop = body.scrollHeight;
  }

  function message(text, visitor = false) {
    const bubble = document.createElement("p");
    bubble.className = visitor ? "bomba-chat-message bomba-chat-message--visitor" : "bomba-chat-message";
    bubble.textContent = text;
    log.append(bubble);
    scrollToLatest();
  }

  function action(text, callback) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.addEventListener("click", callback);
    actions.append(button);
    return button;
  }

  function showOptions() {
    actions.replaceChildren();
    flows.forEach((flow) => action(flow.label, () => answer(flow)));
  }

  function checkoutLink() {
    // Use only the dedicated Bomba Caseira offer, never the separate recurring plan.
    const checkout = document.querySelector("#pricing .shake-offer-featured a[href]");
    if (!checkout || checkout.getAttribute("aria-disabled") === "true") return null;
    const url = new URL(checkout.href, location.href);
    return ["https:", "http:"].includes(url.protocol) && !checkout.getAttribute("href").startsWith("#")
      ? checkout.getAttribute("href")
      : null;
  }

  function showOffer(flow) {
    const offer = document.createElement("a");
    const checkout = checkoutLink();
    offer.className = "bomba-chat-offer";
    offer.href = checkout || "#pricing";
    offer.textContent = checkout ? "Comprar a Bomba Caseira" : "Ver a oferta da Bomba Caseira";
    offer.addEventListener("click", () => {
      track("bomba_chat_purchase_click", {
        objection_id: flow.id,
        destination: checkout ? "checkout" : "offer",
      });
      closeChat(false);
    });
    actions.append(offer);
    action("Ver outras dúvidas", () => {
      message(greeting);
      showOptions();
      actions.querySelector("button").focus({ preventScroll: true });
      scrollToLatest();
    });
    if (!panel.hidden && panel.contains(document.activeElement) && document.activeElement === closeButton) {
      offer.focus({ preventScroll: true });
    }
    scrollToLatest();
  }

  function answer(flow) {
    track("bomba_chat_objection_select", { objection_id: flow.id });
    closeButton.focus({ preventScroll: true });
    actions.replaceChildren();
    message(flow.label, true);
    let index = 0;

    function reply() {
      typing.hidden = false;
      scrollToLatest();
      window.setTimeout(() => {
        typing.hidden = true;
        message(flow.messages[index]);
        index += 1;
        if (index < flow.messages.length) reply();
        else showOffer(flow);
      }, index === 0 ? 550 : 850);
    }

    reply();
  }

  function openChat(source) {
    const firstOpen = !opened;
    if (firstOpen) {
      opened = true;
      message(greeting);
      showOptions();
    }
    nudge.hidden = true;
    launcher.hidden = true;
    launcher.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    track("bomba_chat_open", { source, reopen: !firstOpen });
    (firstOpen ? actions.querySelector("button") : closeButton).focus({ preventScroll: true });
    scrollToLatest();
  }

  function closeChat(restoreFocus = true) {
    panel.hidden = true;
    launcher.hidden = false;
    launcher.setAttribute("aria-expanded", "false");
    if (restoreFocus) launcher.focus({ preventScroll: true });
    updatePlacement();
  }

  // The closed launcher yields to sales CTAs when they pass behind it.
  function updatePlacement() {
    if (placementPending) return;
    placementPending = true;
    requestAnimationFrame(() => {
      placementPending = false;
      if (!panel.hidden) return;
      launcher.style.visibility = "";
      const dock = launcher.getBoundingClientRect();
      const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
      const offers = [...document.querySelectorAll("#main :is(.st-btn-red, .st-btn-soft, .st-btn-light, .shake-offer-buy)")];
      const offerRects = offers.map((offer) => offer.getBoundingClientRect());
      const blocked = offerRects.some((offer) => overlaps(dock, offer));
      if (blocked && document.activeElement !== launcher) launcher.style.visibility = "hidden";
      nudge.hidden = opened || !canShowNudge || blocked;
      if (!nudge.hidden && offerRects.some((offer) => overlaps(nudge.getBoundingClientRect(), offer))) nudge.hidden = true;
    });
  }

  launcher.addEventListener("click", () => openChat("launcher"));
  nudge.addEventListener("click", () => openChat("nudge"));
  closeButton.addEventListener("click", () => closeChat());
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeChat();
  });
  window.addEventListener("scroll", updatePlacement, { passive: true });
  window.addEventListener("resize", updatePlacement);
  chat.hidden = false;
  updatePlacement();
  window.setTimeout(() => {
    canShowNudge = true;
    updatePlacement();
  }, 20000);
})();
