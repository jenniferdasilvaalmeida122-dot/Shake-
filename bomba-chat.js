(() => {
  const stages = {
    desire: {
      number: 1,
      messages: ["Oii, linda! 🧡", "Se você pudesse escolher, quais curvas gostaria de desenvolver?"],
      choices: [
        ["pernas", "Pernas mais grossas", "difficulty", "Vamos pensar no que pode te ajudar a sustentar a rotina de treino de pernas."],
        ["bumbum", "Bumbum mais volumoso", "difficulty", "Vamos ver como a alimentação pode apoiar o treino de glúteos."],
        ["ambos", "Os dois! 😍", "difficulty", "Pernas e glúteos podem fazer parte do mesmo plano de treino e alimentação. 🍑"],
      ],
    },
    difficulty: {
      number: 2,
      messages: ["Me conta uma coisinha… Qual é a sua maior dificuldade para ganhar massa?"],
      choices: [
        ["comer", "Tenho dificuldade de comer bastante", "nutrition", "Quando porções maiores pesam, pode ser mais prático complementar a alimentação com um lanche que caiba na sua rotina."],
        ["volume", "Treino, mas ganho pouco volume", "nutrition", "Se você já treina e vê pouca evolução, vale olhar também para o que come ao longo da semana e para o seu descanso."],
        ["alimentacao", "Não sei como me alimentar", "nutrition", "Com tanta dica por aí, é normal ficar perdida. Você pode começar observando como são suas refeições e seus lanches hoje."],
        ["inicio", "Ainda estou começando", "nutrition", "Tudo bem começar aos poucos. Escolher um horário que você consegue manter já ajuda a organizar a alimentação."],
      ],
    },
    nutrition: {
      number: 3,
      messages: [
        "Sabia que o treino é apenas uma parte do processo?",
        "Seus músculos também precisam receber calorias e nutrientes suficientes para se desenvolver. Por isso, cuidar da alimentação é tão importante quanto manter uma rotina de exercícios. Faz sentido, né?",
      ],
      choices: [
        ["concordo", "Sim, faz todo sentido!", "mechanism"],
        ["entender", "Quero entender melhor", "mechanism", "O treino estimula os músculos. A alimentação fornece energia e nutrientes, e o descanso dá tempo para a recuperação."],
      ],
    },
    mechanism: {
      number: 4,
      messages: [
        "Agora imagina poder complementar sua alimentação com shakes cremosos e gostosos…",
        "Preparados na sua própria cozinha, com ingredientes simples que você encontra no supermercado. Isso facilitaria sua rotina?",
      ],
      choices: [
        ["facilitaria", "Sim, facilitaria muito! 😍", "recipe", "Pensa em já ter uma combinação à mão para o próximo lanche."],
        ["demonstracao", "Quero ver como funciona", "recipe", "Vou te mostrar uma combinação com quatro ingredientes."],
        ["duvidas", "Ainda tenho dúvidas", "recipe", "Tudo bem! O shake pode complementar um lanche conforme a sua rotina. Ele não substitui o treino nem determina em que parte do corpo você vai ganhar volume."],
      ],
    },
    recipe: {
      number: 5,
      messages: ["Olha só essa combinação! 🥰", "Banana + aveia + leite + pasta de amendoim. Ingredientes simples que podem ser combinados para preparar um shake hipercalórico."],
      choices: [["mais_receitas", "Quero conhecer mais receitas", "product"]],
    },
    product: {
      number: 6,
      messages: [
        "É exatamente essa a proposta da Bomba Caseira! 🍑",
        "O Método das Ex-Magrinhas reúne 360 receitas de hipercalóricos caseiros para mulheres que desejam complementar sua alimentação e desenvolver suas curvas.",
        "Imagine ter diversas opções de shakes gostosos para variar durante a semana, sem precisar ficar procurando receitas na internet.",
      ],
      choices: [
        ["metodo", "Quero conhecer o método", "offer", "As receitas ajudam você a escolher o que preparar e encaixar na sua rotina."],
        ["entregaveis", "O que está incluso?", "offer", "Além das receitas de shakes, a oferta inclui quatro bônus de receitas proteicas."],
        ["valor", "Quero saber o valor", "offer", "Aqui estão o valor e as condições da oferta atual."],
      ],
    },
    offer: {
      number: 7,
      messages: ["Aqui está a oferta da Bomba Caseira. 🍑"],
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
      list(["2 bananas maduras", "300 ml de leite integral", "4 colheres de sopa de aveia", "2 colheres de sopa de pasta de amendoim"]),
      element("p", "Bata tudo no liquidificador até ficar cremoso. Sirva gelado."),
    );
    const credit = element("a", "Foto: Ourlibrary / Wikimedia Commons (CC0)", "bomba-chat-credit");
    credit.href = "https://commons.wikimedia.org/wiki/File:Banana_Smoothie.jpg";
    credit.target = "_blank";
    credit.rel = "noopener noreferrer";
    recipe.append(credit);
    return recipe;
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
    const offer = card("Bomba Caseira — Método das Ex-Magrinhas", "./media/foto-topo-bb-ja.png", "Imagem do guia Bomba Caseira e das receitas de shakes");
    const bonuses = [...document.querySelectorAll(".shake-bonuses li h3")].map((heading) => heading.textContent.trim());
    const price = document.querySelector("#pricing .shake-offer-total")?.textContent.trim();
    offer.append(element("p", "360 receitas de shakes hipercalóricos caseiros, com ingredientes simples e ideias para variar durante a semana."));
    if (bonuses.length) {
      offer.append(element("p", "Bônus inclusos", "bomba-chat-card-label"), list(bonuses));
    }
    if (price) offer.append(element("p", price + " · pagamento único", "bomba-chat-card-price"));
    return offer;
  }

  function showPurchase() {
    const checkout = checkoutLink();
    const link = element("a", "QUERO COMEÇAR MINHA JORNADA 🍑", "bomba-chat-offer");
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
        if (next === "recipe") log.append(recipeCard());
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
