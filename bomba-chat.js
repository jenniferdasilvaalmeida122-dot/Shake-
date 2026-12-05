(() => {
  const stages = {
    desire: {
      number: 1,
      messages: ["Oii, musa! 🧡", "Me conta… se você pudesse mudar uma coisa no espelho hoje, o que seria?"],
      choices: [
        ["pernas", "Engrossar minhas pernas 🦵", "difficulty"],
        ["bumbum", "Ganhar um bumbum GG 🍑", "difficulty"],
        ["ambos", "Ganhar perna e bunda sem perder a cintura 😍", "difficulty"],
      ],
    },
    difficulty: {
      number: 2,
      messages: ["Amei!", "Mas me conta… o que mais atrapalha você a conquistar esse resultado hoje?"],
      choices: [
        ["peso", "Como bastante, mas não consigo ganhar corpo", "nutrition", "Entendo. Dá frustração comer bastante e ainda não ver a mudança que procura."],
        ["comer", "Fico cheia rapidinho e não consigo comer mais", "nutrition", "Quando você fica cheia rápido, aumentar as porções pode ser difícil mesmo."],
        ["volume", "Treino perna e glúteo, mas não vejo resultado", "nutrition", "Se você já treina, vale olhar também para o que come e como descansa ao longo da semana."],
        ["medo_barriga", "Quero ganhar massa, mas tenho medo de ganhar barriga", "nutrition", "É compreensível. O corpo distribui o ganho de peso de um jeito próprio, e acompanhar suas medidas pode ajudar a entender sua evolução."],
        ["alimentacao", "Não sei o que comer para crescer", "nutrition", "Com tanta dica por aí, é normal ficar na dúvida. Vamos começar com uma ideia simples."],
      ],
    },
    nutrition: {
      number: 3,
      messages: [
        "E se eu te dissesse que você não precisa aumentar o tamanho do prato para ganhar mais perna e bumbum? 👀🍑",
        "Existe uma diferença ENORME entre comer muito e consumir muitas calorias.",
        "E entender essa diferença pode facilitar MUITO seu ganho de massa…",
      ],
      choices: [
        ["entender", "Como assim? 😳", "mechanism", "Duas porções do mesmo tamanho podem fornecer quantidades diferentes de energia. Os ingredientes fazem diferença."],
        ["descobrir", "Quero descobrir!", "mechanism"],
      ],
    },
    mechanism: {
      number: 4,
      messages: [
        "Imagina consumir cerca de 700 calorias em uma única vitamina. Nesse exemplo, são só quatro ingredientes de supermercado. 😳",
        "Sem precisar comer até passar mal ou gastar uma fortuna com hipercalóricos proteicos caros.",
        "Essa é a vantagem das Bombas Caseiras! 🍑",
        "Quer descobrir alguns exemplos?",
      ],
      choices: [
        ["demonstracao", "Quero ver a receita! 😍", "recipe"],
        ["me_mostra", "Me mostra!", "recipe"],
      ],
    },
    recipe: {
      number: 5,
      messages: [
        "Olha só essa vitamina rica em proteína! 🔥",
        "Basta bater tudo no liquidificador!",
        "Agora imagina ter 360 receitas assim, uma diferente pra cada dia, pra nunca enjoar e facilitar seu ganho de massa…",
      ],
      choices: [["mais_receitas", "Quero conhecer essas receitas! 😍", "product"]],
    },
    product: {
      number: 6,
      messages: [
        "Te apresento a BOMBA CASEIRA! 🍑",
        "O Método do bumbum GG reúne 360 receitas de hipercalóricos proteicos caseiros para quem quer engrossar as pernas, ganhar bunda GG e desenvolver um shape mais volumoso.",
        "Olha só essas evoluções! 😳👇",
        "Mais pernas, mais glúteos e foco no ganho de massa saudável.",
        "Já imaginou perceber a diferença até naquela calça jeans que você adora? 😍",
      ],
      choices: [
        ["metodo", "Quero começar! 🍑", "offer"],
        ["entregaveis", "O que vou receber?", "offer", "Além das receitas de shakes, a oferta inclui quatro bônus de receitas proteicas."],
        ["valor", "Quanto custa?", "offer", "Aqui estão o valor e as condições da oferta atual."],
      ],
    },
    offer: {
      number: 7,
      messages: ["Chega de ficar sem saber o que comer para ganhar corpo!"],
      choices: [],
    },
  };

  const chat = document.getElementById("bomba-chat");
  if (!chat) return;

  const panel = chat.querySelector(".bomba-chat-panel");
  const launcher = chat.querySelector(".bomba-chat-launcher");
  const nudge = chat.querySelector(".bomba-chat-nudge");
  const badge = launcher.querySelector(".bomba-chat-unread");
  const closeButton = chat.querySelector(".bomba-chat-close");
  const skipButton = chat.querySelector(".bomba-chat-skip");
  const restartButton = chat.querySelector(".bomba-chat-restart");
  const body = chat.querySelector(".bomba-chat-body");
  const log = chat.querySelector(".bomba-chat-log");
  const typing = chat.querySelector(".bomba-chat-typing");
  const actions = chat.querySelector(".bomba-chat-actions");

  let step = null;
  let timer;
  let journey = "guided";
  let stageReady = false;
  let stageViewed = false;
  let abandonmentSent = false;
  let canShowNudge = false;
  let unread = 0;
  let hasOpened = false;
  let reminderTimers = [];
  const openedKey = "bomba-chat-opened";
  try {
    hasOpened = sessionStorage.getItem(openedKey) === "1";
  } catch {
    // The conversation works when storage is disabled.
  }

  function setUnread(count) {
    unread = count;
    badge.hidden = count === 0;
    badge.textContent = count > 99 ? "99+" : String(count);
    launcher.setAttribute("aria-label", count === 0
      ? "Abrir assistente Bomba Caseira"
      : `Abrir assistente Bomba Caseira, ${count} ${count === 1 ? "mensagem nova" : "mensagens novas"}`);
  }
  let placementPending = false;
  let completed = false;

  function track(event, details = {}) {
    const consent = window.Cookiebot?.consent;
    if (consent && consent.statistics !== true) return;
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event, funnel: "bomba_caseira", step, stage: stages[step]?.number, journey, ...details });
    }
  }

  function scrollToLatest() {
    if (!panel.hidden) body.scrollTop = body.scrollHeight;
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function message(text, visitor = false) {
    const bubble = element("p", text, "bomba-chat-message");
    if (visitor) bubble.classList.add("bomba-chat-message--visitor");
    log.append(bubble);
    if (!visitor && panel.hidden && hasOpened) setUnread(unread + 1);
    scrollToLatest();
  }

  function addChoice([id, text, next, response]) {
    const button = element("button", text);
    button.type = "button";
    button.addEventListener("click", () => {
      track("bomba_chat_choice_select", { choice_id: id, next_step: next });
      if (step === "difficulty") track("bomba_chat_objection_select", { objection_id: id });
      message(text, true);
      enterStage(next, response);
    });
    actions.append(button);
  }

  function card(title, source, alt) {
    const article = element("article", null, "bomba-chat-card");
    const image = element("img");
    image.src = source;
    image.alt = alt;
    article.append(image, element("h3", title));
    return article;
  }

  function list(items) {
    const ul = element("ul");
    items.forEach((item) => ul.append(element("li", item)));
    return ul;
  }

  function recipeCard() {
    const recipe = card("Shake de banana com aveia", "./media/otimizadas/bomba-chat-shake-demo.webp", "Foto ilustrativa de uma vitamina de banana");
    recipe.append(
      list(["🥛 Leite integral", "🍌 Banana", "🥜 Pasta de amendoim", "🌾 Aveia"]),
      element("p", "🔥 Aproximadamente 700 calorias"),
      element("p", "💪 Aproximadamente 25 g de proteína"),
    );
    const credit = element("a", "Foto: Ourlibrary / Wikimedia Commons (CC0)", "bomba-chat-credit");
    credit.href = "https://commons.wikimedia.org/wiki/File:Banana_Smoothie.jpg";
    credit.target = "_blank";
    credit.rel = "noopener noreferrer";
    recipe.append(credit);
    return recipe;
  }

  function resultsCarousel() {
    const photos = [
      "./media/otimizadas/primeiro-antes-depois.webp",
      "./media/otimizadas/galeria-shake-03-nova.webp",
      "./media/otimizadas/galeria-shake-05-nova.webp",
    ];
    const gallery = element("article", null, "bomba-chat-card bomba-chat-results");
    gallery.setAttribute("aria-label", "Galeria de antes e depois");
    const frame = element("div", null, "bomba-chat-results-frame");
    const image = element("img");
    const controls = element("div", null, "bomba-chat-results-controls");
    const previous = element("button", "‹");
    const next = element("button", "›");
    const position = element("span");
    position.setAttribute("aria-live", "polite");
    previous.type = next.type = "button";
    previous.setAttribute("aria-label", "Foto anterior");
    next.setAttribute("aria-label", "Próxima foto");
    let current = 0;

    function showPhoto() {
      image.src = photos[current];
      image.alt = "Foto comparativa de antes e depois " + (current + 1);
      position.textContent = (current + 1) + " / " + photos.length;
    }

    previous.addEventListener("click", () => {
      current = (current + photos.length - 1) % photos.length;
      showPhoto();
    });
    next.addEventListener("click", () => {
      current = (current + 1) % photos.length;
      showPhoto();
    });
    frame.append(image);
    controls.append(previous, position, next);
    gallery.append(
      element("h3", "ANTES × DEPOIS"),
      frame,
      controls,
    );
    showPhoto();
    return gallery;
  }

  function checkoutLink() {
    const checkout = document.querySelector("#pricing .shake-offer-featured a[href]");
    const href = checkout?.getAttribute("href")?.trim();
    if (!href || href.startsWith("#") || checkout.getAttribute("aria-disabled") === "true") return null;
    try {
      const url = new URL(href, location.href);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
    } catch {
      return null;
    }
  }

  function offerCard() {
    const offer = card("BOMBA CASEIRA 🍑", "./media/otimizadas/foto-topo-bb-ja.webp", "Imagem do guia Bomba Caseira e das receitas de shakes");
    const bonuses = [...document.querySelectorAll(".shake-bonuses li h3")].map((heading) => heading.textContent.trim());
    const price = document.querySelector("#pricing .shake-offer-total")?.textContent.trim();
    offer.append(
      element("p", "Método das Ex-Magrinhas", "bomba-chat-card-label"),
      element("p", "360 RECEITAS HIPERCALÓRICAS CASEIRAS"),
      list([
        "🔥 Quase uma receita diferente por dia durante um ano inteiro.",
        "🔥 Mais calorias sem comer pratos gigantes.",
        "🔥 Vitaminas bomba com ingredientes simples de supermercado.",
        "🔥 Hipercalóricos caseiros sem depender de suplementos caros.",
        "🔥 Receitas variadas para não enjoar.",
        "🔥 Mais combustível para o crescimento das pernas e glúteos com seus treinos.",
      ]),
    );
    const summary = element("div", null, "bomba-chat-card");
    const details = element("button", "QUERO GANHAR PERNAS E BUMBUM GG 🍑", "bomba-chat-offer");
    details.type = "button";
    const summaryTitle = element("h3", "Olha tudo que você leva hoje 👇");
    summaryTitle.tabIndex = -1;
    details.addEventListener("click", () => {
      track("bomba_chat_choice_select", { choice_id: "ver_resumo_oferta", next_step: "offer" });
      summaryTitle.focus({ preventScroll: true });
      body.scrollTop += summaryTitle.getBoundingClientRect().top - body.getBoundingClientRect().top;
    });
    summary.append(
      summaryTitle,
      list(["✅ 360 receitas de Bomba Caseira pra glúteo e pernas", "✅ Ingredientes simples de supermercado", "✅ Pronta em 3 minutos"]),
    );
    if (bonuses.length) {
      summary.append(list(bonuses.map((bonus, i) => "🎁 Bônus " + (i + 1) + ": " + bonus)));
    }
    const previousPrice = document.querySelector("#pricing .shake-offer-terms del")?.textContent.trim();
    if (price) {
      summary.append(
        element("p", (previousPrice ? previousPrice + " por apenas " : "") + price, "bomba-chat-card-price"),
        element("p", "Menos de R$ 0,45 por dia 😱", "bomba-chat-offer-note"),
      );
    }
    offer.append(details, summary);
    return offer;
  }

  function showPurchase() {
    const checkout = checkoutLink();
    const link = element("a", "QUERO MEU BUMBUM NA NUCA 🍑", "bomba-chat-offer");
    link.href = checkout || "#pricing";
    if (!checkout) {
      actions.append(element("p", "Veja a oferta na página. O link de pagamento ainda não está disponível.", "bomba-chat-offer-note"));
    }
    link.addEventListener("click", () => {
      if (checkout) {
        const clickId = window.crypto?.randomUUID?.();
        track("bomba_chat_checkout_click", { chat_click_id: clickId });
        track("bomba_chat_purchase_click", { destination: "checkout", chat_click_id: clickId });
      } else {
        track("bomba_chat_offer_click", { destination: "offer" });
      }
      closeChat(false);
      if (!checkout) document.querySelector("#pricing")?.scrollIntoView();
    });
    actions.append(link);
  }

  function recordStageView() {
    if (!stageReady || stageViewed || panel.hidden) return;
    stageViewed = true;
    track("bomba_chat_stage_view");
    if (step === "offer") {
      track("bomba_chat_offer_view", { checkout_available: Boolean(checkoutLink()) });
      completed = true;
      track("bomba_chat_funnel_complete", { full_journey: journey === "guided" });
    }
  }

  function enterStage(next, response) {
    window.clearTimeout(timer);
    step = next;
    stageReady = false;
    stageViewed = false;
    abandonmentSent = false;
    skipButton.hidden = next === "offer";
    if (actions.contains(document.activeElement)) closeButton.focus({ preventScroll: true });
    actions.replaceChildren();
    typing.hidden = true;
    const stage = stages[next];
    const messages = response ? [response, ...stage.messages] : stage.messages;

    function reveal(index) {
      if (index === messages.length) {
        if (next === "offer") {
          log.append(offerCard());
          showPurchase();
        }
        stage.choices.forEach(addChoice);
        stageReady = true;
        recordStageView();
        if (document.activeElement === closeButton && !panel.hidden) {
          actions.querySelector("button, a")?.focus({ preventScroll: true });
        }
        scrollToLatest();
        return;
      }
      typing.hidden = false;
      scrollToLatest();
      timer = window.setTimeout(() => {
        typing.hidden = true;
        message(messages[index]);
        if (next === "recipe" && index === (response ? 1 : 0)) log.append(recipeCard());
        if (next === "product" && index === (response ? 3 : 2)) log.append(resultsCarousel());
        reveal(index + 1);
      }, index === 0 ? 320 : 440);
    }

    reveal(0);
  }

  function reportAbandonment(reason) {
    if (!step || completed || abandonmentSent) return;
    abandonmentSent = true;
    track("bomba_chat_abandon", { reason });
  }

  function openChat(source) {
    const reopen = step !== null;
    hasOpened = true;
    try {
      sessionStorage.setItem(openedKey, "1");
    } catch {
      // Keep the opened state in this page when storage is disabled.
    }
    reminderTimers.forEach(id => window.clearTimeout(id));
    reminderTimers = [];
    canShowNudge = false;
    setUnread(0);
    nudge.hidden = true;
    launcher.hidden = true;
    chat.style.translate = "";
    launcher.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    closeButton.focus({ preventScroll: true });
    if (!reopen) enterStage("desire");
    else {
      abandonmentSent = false;
      recordStageView();
    }
    track("bomba_chat_open", { source, reopen });
    scrollToLatest();
  }

  function closeChat(restoreFocus = true) {
    reportAbandonment("close");
    panel.hidden = true;
    launcher.hidden = false;
    launcher.setAttribute("aria-expanded", "false");
    if (restoreFocus) launcher.focus({ preventScroll: true });
    updatePlacement();
  }

  function updatePlacement() {
    if (placementPending) return;
    placementPending = true;
    requestAnimationFrame(() => {
      placementPending = false;
      if (!panel.hidden) return;
      launcher.style.visibility = "";
      chat.style.translate = "";
      const dock = launcher.getBoundingClientRect();
      const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
      const offers = [...document.querySelectorAll("#main :is(.st-btn-red, .st-btn-soft, .st-btn-light, .shake-offer-buy)")];
      const offerRects = offers.map((offer) => offer.getBoundingClientRect());
      const offset = [0, 60, 120].find(distance => !offerRects.some(offer =>
        overlaps(new DOMRect(dock.x, dock.y - distance, dock.width, dock.height), offer)
      ));
      const blocked = offset === undefined;
      if (offset) chat.style.translate = `0 -${offset}px`;
      if (blocked && document.activeElement !== launcher) launcher.style.visibility = "hidden";
      nudge.hidden = hasOpened || !canShowNudge || blocked;
      if (!nudge.hidden && offerRects.some((offer) => overlaps(nudge.getBoundingClientRect(), offer))) nudge.hidden = true;
    });
  }

  launcher.addEventListener("click", () => openChat("launcher"));
  nudge.addEventListener("click", () => openChat("nudge"));
  closeButton.addEventListener("click", () => closeChat());
  skipButton.addEventListener("click", () => {
    track("bomba_chat_choice_select", { choice_id: "ir_para_oferta", next_step: "offer" });
    journey = "shortcut";
    closeButton.focus({ preventScroll: true });
    enterStage("offer");
  });
  restartButton.addEventListener("click", () => {
    reportAbandonment("restart");
    track("bomba_chat_restart");
    completed = false;
    journey = "guided";
    log.replaceChildren();
    closeButton.focus({ preventScroll: true });
    enterStage("desire");
  });
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeChat();
  });
  window.addEventListener("pagehide", () => reportAbandonment("page_exit"));
  window.addEventListener("scroll", updatePlacement, { passive: true });
  window.addEventListener("resize", updatePlacement);
  chat.hidden = false;
  updatePlacement();
  function scheduleReminder(delay, action) {
    reminderTimers.push(window.setTimeout(() => {
      if (!hasOpened) action();
    }, delay));
  }

  function showNudge() {
    canShowNudge = true;
    updatePlacement();
    scheduleReminder(7000, () => {
      canShowNudge = false;
      updatePlacement();
    });
  }

  if (!hasOpened) {
    scheduleReminder(2000, () => setUnread(1));
    scheduleReminder(20000, showNudge);
    scheduleReminder(65000, () => {
      setUnread(unread + 1);
      showNudge();
    });
  }
})();
