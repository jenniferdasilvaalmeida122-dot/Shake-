(() => {
  const stages = {
    desire: {
      number: 1,
      messages: ["Oii, linda! 🧡", "Se você pudesse escolher, qual seria a transformação dos seus sonhos?"],
      choices: [
        ["pernas", "Engrossar minhas pernas 🦵", "difficulty"],
        ["bumbum", "Ganhar um bumbum GG 🍑", "difficulty"],
        ["ambos", "Ganhar perna e bunda sem perder a cintura 😍", "difficulty"],
      ],
    },
    difficulty: {
      number: 2,
      messages: ["Amei! 😍", "Mas me conta… o que mais atrapalha você a conquistar esse resultado hoje?"],
      choices: [
        ["peso", "Como bastante, mas não consigo ganhar corpo", "nutrition", "Entendo. É frustrante sentir que você come bastante e ainda não vê a mudança que procura."],
        ["comer", "Fico cheia rapidinho e não consigo comer mais", "nutrition", "Faz sentido. Quando você fica cheia rápido, pode ser difícil aumentar as porções."],
        ["volume", "Treino perna e glúteo, mas não vejo resultado", "nutrition", "Se você já treina, vale olhar também para o que come e como descansa ao longo da semana."],
        ["medo_barriga", "Quero ganhar massa, mas tenho medo de ganhar barriga", "nutrition", "É compreensível ter esse receio. Não dá para escolher onde o corpo acumula gordura, mas você pode acompanhar suas medidas e ajustar sua rotina aos poucos."],
        ["alimentacao", "Não sei o que comer para crescer", "nutrition", "Com tanta dica por aí, é normal ficar na dúvida. Vamos começar pelo básico."],
      ],
    },
    nutrition: {
      number: 3,
      messages: [
        "Você sabia que uma mulher pode comer 6 vezes ao dia e ainda assim não consumir calorias suficientes para ganhar massa?",
        "Parece estranho, né? 😳",
        "Mas seus músculos não contam quantas vezes você comeu.",
        "Eles precisam receber calorias e proteínas suficientes para crescer.",
        "E é aí que muita mulher erra: aumenta o tamanho do prato quando poderia aumentar a quantidade de calorias de cada refeição.",
        "Faz sentido, né?",
      ],
      choices: [
        ["concordo", "Sim! Nunca tinha pensado nisso", "mechanism"],
        ["entender", "Quero entender melhor", "mechanism", "Duas refeições do mesmo tamanho podem ter quantidades diferentes de calorias, dependendo dos ingredientes."],
      ],
    },
    mechanism: {
      number: 4,
      messages: [
        "Agora imagina concentrar centenas de calorias em um único copo de vitamina… 👀",
        "Sem precisar empurrar mais um prato de comida, comprar suplementos caros ou passar horas na cozinha.",
        "É justamente essa a vantagem dos hipercalóricos caseiros!",
        "Mais calorias em menos volume de comida.",
        "Imagina como isso facilitaria sua rotina! 😍",
      ],
      choices: [
        ["facilitaria", "Facilitaria muito!", "recipe"],
        ["demonstracao", "Quero ver uma receita", "recipe"],
      ],
    },
    recipe: {
      number: 5,
      messages: [
        "Olha só essa BOMBA de calorias! 😳",
        "Tudo isso em uma única vitamina, com apenas 4 ingredientes!",
        "Agora imagina ter 360 combinações como essa à sua disposição, sem precisar comer até passar mal ou tomar sempre a mesma vitamina…",
      ],
      choices: [["mais_receitas", "Quero conhecer essas receitas! 😍", "product"]],
    },
    product: {
      number: 6,
      messages: [
        "É exatamente essa a proposta da BOMBA CASEIRA! 🍑",
        "O Método das Ex-Magrinhas reúne 360 receitas hipercalóricas caseiras para mulheres que querem engrossar as pernas, ganhar bunda e desenvolver um shape mais volumoso.",
        "Olha só essas evoluções! 😳👇",
        "Mais pernas, mais glúteos e foco no ganho de massa saudável. 🍑",
        "Imagina acompanhar sua própria evolução no espelho e perceber a diferença até naquela calça jeans que você adora! 😍",
      ],
      choices: [
        ["metodo", "Quero conhecer o método! 🍑", "offer"],
        ["entregaveis", "O que está incluso?", "offer", "Além das receitas de shakes, a oferta inclui quatro bônus de receitas proteicas."],
        ["valor", "Quero saber o valor", "offer", "Aqui estão o valor e as condições da oferta atual."],
      ],
    },
    offer: {
      number: 7,
      messages: [
        "Chega de ficar sem saber o que comer para ganhar corpo!",
        "Agora você pode dar aos seus músculos o combustível necessário para acompanhar seus treinos.",
      ],
      choices: [],
    },
  };

  const chat = document.getElementById("bomba-chat");
  if (!chat) return;

  const panel = chat.querySelector(".bomba-chat-panel");
  const launcher = chat.querySelector(".bomba-chat-launcher");
  const nudge = chat.querySelector(".bomba-chat-nudge");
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
    const recipe = card("Shake de banana com aveia", "./media/bomba-chat-shake-demo.jpg", "Foto ilustrativa de uma vitamina de banana");
    recipe.append(
      list(["🥛 300 ml de leite integral", "🍌 2 bananas médias", "🥜 30 g de pasta de amendoim", "🌾 40 g de aveia"]),
      element("p", "🔥 Aproximadamente 700 calorias"),
      element("p", "💪 Aproximadamente 25 g de proteína"),
      element("p", "Bata tudo no liquidificador até ficar cremoso. Sirva gelado."),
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
      "./media/primeiro-antes-depois.jpg",
      "./media/galeria-shake-03-nova.png",
      "./media/galeria-shake-05-nova.png",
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
    gallery.append(frame, controls);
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
    const offer = card("BOMBA CASEIRA 🍑", "./media/foto-topo-bb-ja.png", "Imagem do guia Bomba Caseira e das receitas de shakes");
    const bonuses = [...document.querySelectorAll(".shake-bonuses li h3")].map((heading) => heading.textContent.trim());
    const price = document.querySelector("#pricing .shake-offer-total")?.textContent.trim();
    offer.append(
      element("p", "Método das Ex-Magrinhas", "bomba-chat-card-label"),
      element("p", "360 receitas hipercalóricas caseiras."),
      list([
        "🔥 Quase uma receita diferente por dia durante um ano.",
        "🔥 Mais calorias sem precisar comer até passar mal.",
        "🔥 Vitaminas bomba com ingredientes simples de supermercado.",
        "🔥 Hipercalóricos caseiros sem depender de suplementos caros.",
        "🔥 Receitas variadas para não enjoar.",
        "🔥 Mais praticidade para manter sua alimentação e acompanhar seus treinos.",
      ]),
    );
    if (bonuses.length) {
      offer.append(element("p", "Bônus inclusos", "bomba-chat-card-label"), list(bonuses));
    }
    if (price) offer.append(element("p", price + " · pagamento único", "bomba-chat-card-price"));
    return offer;
  }

  function showPurchase() {
    const checkout = checkoutLink();
    const link = element("a", "QUERO GANHAR PERNAS E BUMBUM 🍑", "bomba-chat-offer");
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
    nudge.hidden = true;
    launcher.hidden = true;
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
      const dock = launcher.getBoundingClientRect();
      const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
      const offers = [...document.querySelectorAll("#main :is(.st-btn-red, .st-btn-soft, .st-btn-light, .shake-offer-buy)")];
      const offerRects = offers.map((offer) => offer.getBoundingClientRect());
      const blocked = offerRects.some((offer) => overlaps(dock, offer));
      if (blocked && document.activeElement !== launcher) launcher.style.visibility = "hidden";
      nudge.hidden = step !== null || !canShowNudge || blocked;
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
  window.setTimeout(() => {
    canShowNudge = true;
    updatePlacement();
  }, 20000);
})();
