const traducoes = new Map(Object.entries({
  "Studio Era | Homepage": "Studio Era | Página inicial",
  "Black Friday Sale:": "Oferta de Black Friday:",
  "26% OFF": "26% de desconto",
  "No lock-in contract • Cancel anytime": "Sem fidelidade • Cancele quando quiser",
  "Burn fat.": "Queime gordura.",
  "Build muscle.": "Ganhe músculos.",
  "Boost energy.": "Tenha mais energia.",
  "No more guessing. No more diet BS.": "Chega de adivinhar. Chega de papo furado sobre dietas.",
  "Just follow my plan and finally get the body you've been chasing.": "É só seguir meu plano para finalmente conquistar o corpo que você sempre quis.",
  "Start your 7-day free trial": "Comece seu teste grátis de 7 dias",
  "1.7M": "1,7 mi",
  "1.1M": "1,1 mi",
  "0.8M": "0,8 mi",
  "IG followers": "seguidores no Instagram",
  "YouTube followers": "seguidores no YouTube",
  "Facebook followers": "seguidores no Facebook",
  "Real women": "Mulheres reais",
  "Real results": "Resultados reais",
  "Now it's your turn": "Agora é a sua vez",
  "Before": "Antes",
  "After": "Depois",
  "37 Years old": "37 anos",
  "43 Years old": "43 anos",
  "39 Years old": "39 anos",
  "63 Years old": "63 anos",
  "38 Years old": "38 anos",
  "Get stronger": "Fique mais forte",
  "from your living room": "na sala de casa",
  "No BS fluffy workouts. Just real, effective training that'll tone you up and have you feeling strong AF.": "Nada de treininho que não dá em nada. Só treino de verdade, eficaz, para definir seus músculos e fazer você se sentir forte pra caramba.",
  "This is not \"Another App\"": "Este não é “só mais um app”",
  "Enhance your transformation with our workout library & home training programs.": "Potencialize sua transformação com nossa biblioteca de exercícios e nossos programas de treino em casa.",
  "Start free trial": "Comece o teste grátis",
  "Easy recipes that leave you satisfied": "Receitas fáceis que deixam você satisfeita",
  "No BS pomegranate salads with 15 ingredients you’ve never heard of and 45 minutes you don’t have.": "Nada de saladas de romã com 15 ingredientes que você nunca ouviu falar e 45 minutos que você não tem.",
  "1,255 / 2,200 cals": "1.255 / 2.200 kcal",
  "F 63 g": "G 63 g",
  "Delicious done-for-you meal plans": "Planos alimentares deliciosos e prontos para seguir",
  "You're already low on time. Follow a plan that actually makes your life simpler, not harder.": "Você já tem pouco tempo. Siga um plano que simplifica sua vida de verdade, sem complicar.",
  "Weight": "Peso",
  "13 May 2026": "13 de maio de 2026",
  "Lost 22 lbs": "Perdeu 22 lb",
  "in 3 months": "em 3 meses",
  "You are not alone in this": "Você não está sozinha nessa",
  "Thousands of women in their 30s, 40s, 50s, and 60s, eating big, lifting heavy, and dropping dress sizes alongside you. Mums, professionals, retirees, brides-to-be. You'll fit right in.": "Milhares de mulheres na faixa dos 30, 40, 50 e 60 anos comendo bem, levantando peso e vestindo números menores junto com você. Mães, profissionais, aposentadas, futuras noivas. Você vai se sentir em casa.",
  "I read these and I cry": "Eu leio isso e choro",
  "Real comments from real women in the squad. Dress sizes dropped. Biceps built. Diet prison escaped. They did the work. I just held the dumbbell.": "Comentários reais de mulheres reais da turma. Diminuíram o manequim. Ganharam bíceps. Escaparam da prisão das dietas. Elas fizeram o trabalho. Eu só segurei o halter.",
  "4 months": "4 meses",
  "2 weeks": "2 semanas",
  "1 week": "1 semana",
  "1 month": "1 mês",
  "2 months": "2 meses",
  "3 months": "3 meses",
  "5 months": "5 meses",
  "Mads, I'm 50 and can't tell you how many hours I've wasted doing endless cardio. Your no B.S. messaging, and the workouts and high protein recipes on your Studio Era app have been part of a major mindset shift for me. I'm feeling strong, lean, and nourished for the first time in years.💗": "Mads, tenho 50 anos e perdi a conta de quantas horas desperdicei fazendo cardio sem parar. Seu jeito direto de falar, os treinos e as receitas ricas em proteína do app Studio Era me ajudaram a mudar muito minha forma de pensar. Pela primeira vez em anos, me sinto forte, magra e bem nutrida.💗",
  "I’m 12 pounds down 5 weeks into tracking my deficit. Something clicks when I watch your content. You know what you’re doing girl and you make it so easy!": "Perdi 12 libras em 5 semanas acompanhando meu déficit calórico. Quando vejo seu conteúdo, parece que a ficha cai. Você sabe o que faz, garota, e deixa tudo tão fácil!",
  "I didn’t have hours to spend training. This fit into my schedule and actually worked, which was the biggest win for me.": "Eu não tinha horas para passar treinando. Isso coube na minha rotina e funcionou de verdade, o que foi a maior vitória para mim.",
  "I have listened ONLY to Maddie's advice for the last 5 months and have lost 30 pounds, developed such a healthy and confident mindset around food, my body, doing hard things, etc. Maddie is an incredible influence for everyone but especially for women longing for someone to teach them what a healthy relationship with food, exercise, their body looks like.": "Nos últimos 5 meses, segui APENAS os conselhos da Maddie e perdi 30 libras. Desenvolvi uma atitude muito mais saudável e confiante em relação à comida, ao meu corpo, a fazer coisas difíceis etc. A Maddie é uma influência incrível para todos, especialmente para as mulheres que querem aprender como é ter uma relação saudável com a comida, os exercícios e o próprio corpo.",
  "My new fitness influencer and I’ve been in the game for 10 years following ppl and hands down she’s the real deal 🙏": "Minha nova influenciadora fitness. Já faz 10 anos que acompanho gente nessa área e, sem dúvida, ela é de verdade 🙏",
  "I’m already seeing differences by simply following your diet plan advice. This is the first time I’m starting to eat more real protein, and not just munching on salad and loads of caffeine and protein bars. Thank you for making weight loss and nutrition this simple. Also I always crack up when I watch your videos. Love you, Maddie.": "Já estou vendo diferenças só de seguir suas orientações do plano alimentar. É a primeira vez que estou começando a comer mais proteína de verdade, em vez de só beliscar salada e viver de cafeína e barras de proteína. Obrigada por tornar a perda de peso e a alimentação tão simples. E eu sempre morro de rir quando vejo seus vídeos. Te adoro, Maddie.",
  "So beyond grateful to have found Maddie. She'll never know all the ways she's changed my life but just listen to her and do what she says, put in the work and you WILL 100% forever be changed.": "Sou imensamente grata por ter encontrado a Maddie. Ela nunca vai saber de todas as formas como mudou minha vida. Escute o que ela diz, siga os conselhos e se dedique, e você COM CERTEZA vai mudar para sempre.",
  "Love you, Maddie! Thank you for showing up for all of us. You're amazing 💗": "Te adoro, Maddie! Obrigada por estar presente para todas nós. Você é incrível 💗",
  "Girl! I am so glad I found you. I am 54. I am in menopause and I have gained 50 lbs! Inflammation is ruining my life. I don't even recognize myself anymore. Everything I did before was not helping me lose any wt. I was starving. Over the past week, I have followed your advice eating whole foods. I got on the scales this morning and I swear I am down 12 lbs in less than a week. WTH!!!! I am staying full and not constantly thinking about food. Thank you, thank you, thank you!!!!": "Garota! Que bom que te encontrei. Tenho 54 anos, estou na menopausa e ganhei 50 libras! A inflamação está acabando com a minha vida. Nem me reconheço mais. Nada do que eu fazia antes me ajudava a perder peso. Eu estava passando fome. Na última semana, segui seu conselho e comi alimentos integrais. Subi na balança hoje de manhã e juro que perdi 12 libras em menos de uma semana. Como assim!!!! Estou satisfeita e não fico pensando em comida o tempo todo. Obrigada, obrigada, obrigada!!!!",
  "Join today": "Inscreva-se hoje",
  "with a 7 day free trial": "com 7 dias de teste grátis",
  "◆ Most popular · 26% OFF": "◆ Mais popular · 26% de desconto",
  "/year": "/ano",
  "Just $": "Só $",
  "0.46": "0,46",
  "/day": "/dia",
  "Billed yearly as $": "Cobrança anual de $",
  "Cancel anytime. No commitment.": "Cancele quando quiser. Sem compromisso.",
  "ANNUAL": "ANUAL",
  "Privacy settings / opt out": "Configurações de privacidade / recusar",
  "132 lbs": "132 lb",
  "MONTHLY": "MENSAL",
  "/mo": "/mês",
  "Billed monthly": "Cobrança mensal",
  "WHAT'S INCLUDED WITH YOUR MEMBERSHIP:": "O QUE ESTÁ INCLUSO NA SUA ASSINATURA:",
  "Structured workouts": "Treinos estruturados",
  "High-protein meal plans": "Planos alimentares ricos em proteína",
  "Progress tracking": "Acompanhamento do progresso",
  "Community of women like you": "Comunidade de mulheres como você",
  "Calorie tracking": "Controle de calorias",
  "Regular challenges & live Q&As": "Desafios regulares e sessões de perguntas e respostas ao vivo",
  "Don't take my": "Não acredite só",
  "word for it": "na minha palavra",
  "Hear it from the women doing the work": "Ouça as mulheres que estão fazendo acontecer",
  "Answers": "Respostas",
  "here": "aqui",
  "Will this work if I'm in menopause?": "Funciona se eu estiver na menopausa?",
  "Absolutely! Many of our members are navigating menopause, and Studio Era is designed with women’s unique needs in mind, supporting you through this stage of life with tailored workouts and nutrition guidance.": "Com certeza! Muitas das nossas assinantes estão passando pela menopausa. O Studio Era foi desenvolvido pensando nas necessidades específicas das mulheres, com treinos adaptados e orientações nutricionais para apoiar você nessa fase da vida.",
  "What equipment do I need?": "De quais equipamentos preciso?",
  "We have plenty of bodyweight workouts if you don’t have access to equipment. For the best results, I recommend having three pairs of dumbbells (something around 5 lbs, 10 lbs, and 15 lbs) and a booty band. That’s all you need to absolutely crush it!": "Temos muitos treinos com o peso do corpo para quem não tem acesso a equipamentos. Para obter os melhores resultados, recomendo três pares de halteres (de cerca de 5, 10 e 15 libras) e uma faixa elástica para os glúteos. É tudo o que você precisa para arrasar!",
  "Are the workouts suitable for women of all ages?": "Os treinos são adequados para mulheres de todas as idades?",
  "Yes! Studio Era is designed to support women at every stage of life, from young adulthood to post-menopause.": "Sim! O Studio Era foi desenvolvido para apoiar mulheres em todas as fases da vida, do início da vida adulta à pós-menopausa.",
  "What support is available if I have questions?": "Que tipo de suporte está disponível se eu tiver dúvidas?",
  "You’ll have access to a supportive community of like-minded women, Maddie every week with a group coaching call, plus our customer support team is here to help anytime. You can reach us at support@studioera.co.": "Você terá acesso a uma comunidade acolhedora de mulheres com objetivos semelhantes, a uma chamada semanal de orientação em grupo com a Maddie e à nossa equipe de atendimento, pronta para ajudar a qualquer momento. Fale com a gente em support@studioera.co.",
  "What devices can I play the workouts on?": "Em quais dispositivos posso assistir aos treinos?",
  "You can play the workouts on any smart device that supports casting, such as your TV, laptop, or phone. Simply cast to your preferred screen and get moving!": "Você pode assistir aos treinos em qualquer dispositivo inteligente compatível com transmissão, como TV, notebook ou celular. É só transmitir para a tela que preferir e começar a se mexer!",
  "Does the meal plan have vegetarian options?": "O plano alimentar tem opções vegetarianas?",
  "No, unfortunately, this program isn’t suitable for vegetarians.": "Não. Infelizmente, este programa não é adequado para vegetarianas.",
  "No more guessing.": "Chega de adivinhar.",
  "No more diet BS.": "Chega de papo furado sobre dietas.",
  "Strength training and meal plans for women.": "Treino de força e planos alimentares para mulheres.",
  "Follow": "Siga",
  "Help": "Ajuda",
  "Support": "Suporte",
  "FAQ": "Perguntas frequentes",
  "Legal": "Informações legais",
  "Privacy Policy": "Política de Privacidade",
  "Terms and Conditions": "Termos e Condições",
  "Health Disclaimer": "Aviso sobre Saúde",
  "Data Privacy Notice": "Aviso de Privacidade de Dados",
  "Maddie, Studio Era coach": "Maddie, treinadora do Studio Era",
  "Studio Era app workout library": "Biblioteca de treinos do app Studio Era",
  "High-protein meal from the Studio Era recipe library": "Refeição rica em proteína da biblioteca de receitas do Studio Era",
  "Studio Era community member": "Integrante da comunidade Studio Era",
  "Black Friday Sale: 26% off. See pricing": "Oferta de Black Friday: 26% de desconto. Veja os preços",
  "Maddie's social following": "Seguidores da Maddie nas redes sociais",
  "1.7M IG followers": "1,7 milhão de seguidores no Instagram",
  "1.1M YouTube followers": "1,1 milhão de seguidores no YouTube",
  "0.8M Facebook followers": "800 mil seguidores no Facebook",
  "Previous": "Anterior",
  "Next": "Próximo",
  "Weight trend from 70 to 60 kilograms": "Evolução do peso de 70 para 60 quilos",
  "Was $228": "Antes custava $228",
  "Play video testimonial": "Reproduzir depoimento em vídeo",
  "Social media": "Redes sociais",
  "Build strength, confidence, and consistency with realistic workouts, simple nutrition guidance, and a supportive fitness app designed for real women and real life.": "Ganhe força, confiança e consistência com treinos realistas, orientações simples de nutrição e um app de atividade física acolhedor, feito para mulheres reais e para a vida real.",
  "Nina before": "Nina antes",
  "Nina after": "Nina depois",
  "Chelsea before": "Chelsea antes",
  "Chelsea after": "Chelsea depois",
  "Mel before": "Mel antes",
  "Mel after": "Mel depois",
  "Judy before": "Judy antes",
  "Judy after": "Judy depois",
  "Ashley before": "Ashley antes",
  "Ashley after": "Ashley depois"
}));

const atributosTraduzidos = ["alt", "aria-label", "title", "placeholder"];
const ignorados = "script, style, noscript, template";

function traduzirTexto(node) {
  const texto = node.data.trim();
  const traducao = traducoes.get(texto);
  if (traducao && !node.parentElement?.closest(ignorados)) {
    node.data = node.data.replace(texto, () => traducao);
  }
}

function traduzirElemento(elemento) {
  for (const atributo of atributosTraduzidos) {
    const traducao = traducoes.get(elemento.getAttribute(atributo)?.trim());
    if (traducao) elemento.setAttribute(atributo, traducao);
  }

  if (elemento.matches("a[href^='/']:not([href^='//'])")) {
    elemento.href = new URL(elemento.getAttribute("href"), "https://www.studioera.co").href;
  }
}

function traduzirSubarvore(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    traduzirTexto(node);
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE || node.closest(ignorados)) return;

  traduzirElemento(node);
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const filho = walker.currentNode;
    if (filho.nodeType === Node.TEXT_NODE) traduzirTexto(filho);
    else traduzirElemento(filho);
  }
}

// Framer mounts interactive content after the initial HTML has loaded.
function iniciarTraducao() {
  traduzirSubarvore(document.body);
  const observador = new MutationObserver((alteracoes) => {
    for (const alteracao of alteracoes) {
      if (alteracao.type === "attributes") traduzirElemento(alteracao.target);
      else if (alteracao.type === "characterData") traduzirTexto(alteracao.target);
      else for (const node of alteracao.addedNodes) traduzirSubarvore(node);
    }
  });

  observador.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...atributosTraduzidos, "href"],
  });
}

window.addEventListener("load", iniciarTraducao, { once: true });
