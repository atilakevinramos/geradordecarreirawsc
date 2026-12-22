
const countries = [
  ["BR", "🇧🇷 Brasil"], ["EN", "🏴 Inglaterra"], ["ES", "🇪🇸 Espanha"],
  ["IT", "🇮🇹 Itália"], ["DE", "🇩🇪 Alemanha"], ["FR", "🇫🇷 França"],
  ["PT", "🇵🇹 Portugal"], ["AR", "🇦🇷 Argentina"], ["NL", "🇳🇱 Holanda"],
  ["BE", "🇧🇪 Bélgica"], ["SC", "🏴 Escócia"], ["TR", "🇹🇷 Turquia"],
  ["GR", "🇬🇷 Grécia"], ["MX", "🇲🇽 México"], ["US", "🇺🇸 Estados Unidos"],
  ["JP", "🇯🇵 Japão"], ["KR", "🇰🇷 Coreia do Sul"], ["SA", "🇸🇦 Arábia Saudita"],
  ["CO", "🇨🇴 Colômbia"], ["CL", "🇨🇱 Chile"], ["UY", "🇺🇾 Uruguai"],
  ["PL", "🇵🇱 Polônia"], ["AT", "🇦🇹 Áustria"], ["CH", "🇨🇭 Suíça"],
  ["SE", "🇸🇪 Suécia"], ["NO", "🇳🇴 Noruega"], ["DK", "🇩🇰 Dinamarca"],
  ["AU", "🇦🇺 Austrália"], ["EG", "🇪🇬 Egito"], ["MA", "🇲🇦 Marrocos"]
];

const states = [
  ["AC","Acre"],["AP","Amapá"],["AM","Amazonas"],["PA","Pará"],
  ["RO","Rondônia"],["RR","Roraima"],["TO","Tocantins"],
  ["AL","Alagoas"],["BA","Bahia"],["CE","Ceará"],["MA","Maranhão"],
  ["PB","Paraíba"],["PE","Pernambuco"],["PI","Piauí"],
  ["RN","Rio Grande do Norte"],["SE","Sergipe"],
  ["GO","Goiás"],["MT","Mato Grosso"],["MS","Mato Grosso do Sul"],
  ["DF","Distrito Federal"],["ES","Espírito Santo"],["MG","Minas Gerais"],
  ["RJ","Rio de Janeiro"],["SP","São Paulo"],["PR","Paraná"],
  ["RS","Rio Grande do Sul"],["SC","Santa Catarina"]
];

const formations = [
  "4-4-2", "4-3-3", "3-4-3", "3-5-2", "4-5-1", "4-2-3-1",
  "5-3-2", "5-4-1", "6-3-1", "4-2-4", "5-2-3", "3-2-4-1"
];

const mentalities = [
  { id: "atacante", name: "Atacante" },
  { id: "neutra", name: "Neutra" },
  { id: "defensiva", name: "Defensiva" }
];

const pressures = [
  { id: "alta", name: "Alta" },
  { id: "normal", name: "Normal" },
  { id: "baixa", name: "Baixa" }
];

const templates = [
  {
    name: "O Gigante Adormecido",
    type: "conquista",
    description: "Um clube tradicional vive dias difíceis longe das taças. Assuma o comando e devolva o orgulho à torcida."
  },
  {
    name: "Do Zero ao Topo",
    type: "reconstrucao",
    description: "Comece na base da pirâmide do futebol, enfrente recursos limitados e escreva uma ascensão histórica."
  },
  {
    name: "A Última Esperança",
    type: "reconstrucao",
    description: "Sua missão é reconstruir uma equipe desacreditada e levá-la novamente ao caminho das vitórias."
  },
  {
    name: "Fábrica de Talentos",
    type: "jovens",
    description: "O futuro está nos jovens. Desenvolva promessas e construa uma equipe competitiva sem depender de medalhões."
  },
  {
    name: "O Império dos Jovens",
    type: "jovens",
    description: "Renove a mentalidade do clube apostando em jogadores jovens e desenvolvimento de talentos."
  },
  {
    name: "Sem Dinheiro, Com Glória",
    type: "reconstrucao",
    description: "Com recursos limitados, cada contratação precisa ser planejada. Prove que gestão vale mais que dinheiro."
  },
  {
    name: "Dinastia Nacional",
    type: "conquista",
    description: "Não basta vencer uma vez: seu objetivo é construir uma era de domínio nacional."
  },
  {
    name: "A Ascensão Improvável",
    type: "reconstrucao",
    description: "Ninguém acredita no potencial deste elenco. Prove que organização e paciência podem mudar tudo."
  },
  {
    name: "A Muralha",
    type: "defensivo",
    description: "Defesas ganham campeonatos. Construa um sistema sólido e vença jogos no detalhe."
  },
  {
    name: "A Escola Defensiva",
    type: "defensivo",
    description: "Disciplina tática, linhas compactas e eficiência nos contra-ataques serão suas principais armas."
  },
  {
    name: "O Ataque Imparável",
    type: "ofensivo",
    description: "Futebol ofensivo e agressividade. Marque mais gols que qualquer adversário."
  },
  {
    name: "O Rei de um Estado",
    type: "estado",
    description: "Leve a bandeira do seu estado ao lugar mais alto do futebol brasileiro."
  },
  {
    name: "As Cores da Glória",
    type: "cor",
    description: "Escolha um clube brasileiro pelas cores do uniforme e conquiste o inédito título da Série A."
  },
  {
    name: "O Esquema Inegociável",
    type: "tatico",
    description: "Sua convicção tática está acima de tudo. Adapte os jogadores ao esquema, nunca o esquema aos jogadores."
  },
  {
    name: "Pressão Total",
    type: "tatico",
    description: "Asfixie os adversários com intensidade e pressão durante toda a temporada."
  },
  {
    name: "O Desafio do Treinador",
    type: "combinado",
    description: "Um teste completo de gestão, tática e resiliência sob múltiplas restrições."
  }
];

const attributes = [
  {
    name: "Reconstrução Total",
    types: ["reconstrucao", "jovens"],
    difficulty: ["dificil", "insano"],
    def: "Até 50", mid: "Até 50", att: "Até 50",
    note: "Elenco extremamente limitado. Evolução paciente será fundamental.",
    bux: false
  },
  {
    name: "Clube Modesto",
    types: ["reconstrucao"],
    difficulty: ["medio", "dificil"],
    def: "Até 58", mid: "Até 58", att: "Até 58",
    note: "Uma equipe modesta que precisa crescer com planejamento.",
    bux: false
  },
  {
    name: "Clube Equilibrado",
    types: ["conquista", "combinado"],
    difficulty: ["facil", "medio"],
    def: "Até 65", mid: "Até 65", att: "Até 65",
    note: "Equipe equilibrada, com margem para crescer.",
    bux: false
  },
  {
    name: "Muralha de Ferro",
    types: ["defensivo"],
    difficulty: ["medio", "dificil"],
    def: "Acima de 70", mid: "Até 65", att: "Até 60",
    note: "Defesa sólida, mas o setor ofensivo precisa de atenção.",
    bux: true
  },
  {
    name: "Esquadrão Ofensivo",
    types: ["ofensivo"],
    difficulty: ["medio"],
    def: "Até 60", mid: "Acima de 65", att: "Acima de 70",
    note: "Um ataque poderoso com uma defesa que precisa de ajustes.",
    bux: true
  },
  {
    name: "Ataque Imparável",
    types: ["ofensivo"],
    difficulty: ["facil", "medio"],
    def: "Abaixo de 65", mid: "Abaixo de 70", att: "Acima de 75",
    note: "Estrelas na frente carregando um sistema defensivo vulnerável.",
    bux: true
  },
  {
    name: "Engenharia no Meio",
    types: ["tatico"],
    difficulty: ["medio"],
    def: "Até 62", mid: "Acima de 68", att: "Até 62",
    note: "Controle do meio-campo, mas falta poder de fogo e solidez defensiva.",
    bux: false
  },
  {
    name: "Gigante Adormecido",
    types: ["conquista"],
    difficulty: ["facil", "medio"],
    def: "Entre 65 e 72", mid: "Entre 65 e 72", att: "Entre 65 e 72",
    note: "Clube tradicional que busca recuperar seu protagonismo.",
    bux: true
  }
];

const specialRules = [
  { id: "age30", type: "jovens", text: "Não contratar jogadores com mais de 30 anos." },
  { id: "under23", type: "jovens", text: "Contratar apenas jogadores com 23 anos ou menos." },
  { id: "academy", type: "jovens", text: "Promover pelo menos dois jovens da base por temporada." },
  { id: "academyOnly", type: "jovens", text: "A partir da terceira temporada, priorizar jogadores revelados pela base." },
  { id: "nationality", type: "mercado", text: "Não contratar jogadores estrangeiros durante toda a carreira." },
  { id: "keepBest", type: "gestao", text: "Não vender os três jogadores de maior overall na primeira temporada." },
  { id: "sellStar", type: "gestao", text: "Vender um dos seus melhores jogadores ao receber proposta de clube superior." },
  { id: "noFree", type: "mercado", text: "Não contratar jogadores sem contrato." },
  { id: "noLoans", type: "mercado", text: "Não utilizar jogadores por empréstimo." },
  { id: "stay", type: "carreira", text: "Permanecer no mesmo clube por no mínimo três temporadas." },
  { id: "biggerClub", type: "carreira", text: "Aceitar a primeira proposta oficial de um clube de nível superior." },
  { id: "overall", type: "mercado", text: "Nunca contratar um jogador com overall maior que seu melhor atleta atual." },
  { id: "transferBan", type: "mercado", text: "Não contratar nenhum jogador durante a primeira temporada." },
  { id: "balance", type: "financeiro", text: "Encerrar todas as janelas de transferência com saldo positivo." },
  { id: "squad", type: "gestao", text: "Manter um elenco com no máximo 22 jogadores." }
];

const objectives = [
  { text: "Conquistar o campeonato nacional da primeira divisão em até cinco temporadas.", difficulty: ["medio", "dificil"] },
  { text: "Levar um clube de divisão inferior até a elite nacional e garantir sua permanência.", difficulty: ["facil", "medio"] },
  { text: "Conquistar a Copa Nacional com um clube fora do grupo dos favoritos.", difficulty: ["facil", "medio"] },
  { text: "Classificar o clube para a principal competição continental.", difficulty: ["facil", "medio"] },
  { text: "Conquistar o título da principal competição continental.", difficulty: ["dificil", "insano"] },
  { text: "Conquistar dois títulos nacionais consecutivos.", difficulty: ["medio", "dificil"] },
  { text: "Conquistar um título relevante utilizando a maioria de jogadores da base entre os titulares.", difficulty: ["dificil", "insano"] },
  { text: "Conquistar títulos em duas divisões diferentes com o mesmo clube.", difficulty: ["medio", "dificil"] },
  { text: "Vencer Liga Nacional, Copa Nacional e Copa Continental na mesma temporada.", difficulty: ["insano"] },
  { text: "Conquistar um campeonato nacional de forma invicta ou com no máximo uma derrota.", difficulty: ["insano"] }
];

let currentChallenge = null;
let toastTimer = null;

function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function fillSelect(id, items) {
  const select = document.getElementById(id);

  items.forEach(item => {
    const option = document.createElement("option");
    option.value = item[0];
    option.textContent = item[1];
    select.appendChild(option);
  });
}

function initialize() {
  fillSelect("country", countries);
  fillSelect("state", states);

  formations.forEach(item => {
    const option = document.createElement("option");
    option.value = item;
    option.textContent = item;
    document.getElementById("formation").appendChild(option);
  });

  updateCareerCount();
}

function resetFilters() {
  document.getElementById("country").value = "aleatorio";
  document.getElementById("state").value = "aleatorio";
  document.getElementById("difficulty").value = "aleatorio";
  document.getElementById("challengeType").value = "aleatorio";
  document.getElementById("formation").value = "aleatorio";
  document.getElementById("mentality").value = "aleatorio";
  document.getElementById("pressure").value = "aleatorio";
  document.getElementById("rulesCount").value = "2";
  document.getElementById("allowBux").checked = false;

  showToast("Filtros restaurados.");
}

function getFilters() {
  return {
    country: document.getElementById("country").value,
    state: document.getElementById("state").value,
    difficulty: document.getElementById("difficulty").value,
    type: document.getElementById("challengeType").value,
    formation: document.getElementById("formation").value,
    mentality: document.getElementById("mentality").value,
    pressure: document.getElementById("pressure").value,
    rulesCount: Number(document.getElementById("rulesCount").value),
    allowBux: document.getElementById("allowBux").checked
  };
}

function generateChallenge() {
  const filters = getFilters();

  let type = filters.type;

  if (filters.state !== "aleatorio" && type === "aleatorio") {
    type = "estado";
  }

  if (filters.country !== "aleatorio" && filters.country !== "BR" && type === "aleatorio") {
    type = "reconstrucao";
  }

  if (type === "aleatorio") {
    const possibleTypes = [
      "reconstrucao", "conquista", "jovens",
      "defensivo", "ofensivo", "tatico", "combinado"
    ];

    if (filters.allowBux) possibleTypes.push("cor");
    type = randomItem(possibleTypes);
  }

  if (type === "cor" && !filters.allowBux) {
    showToast("Ative a opção Bux para liberar esse desafio.");
    return;
  }

  const difficulty = filters.difficulty === "aleatorio"
    ? randomItem(["facil", "medio", "dificil", "insano"])
    : filters.difficulty;

  let country = null;
  let state = null;

  if (type === "estado" || filters.state !== "aleatorio") {
    state = filters.state === "aleatorio"
      ? randomItem(states)
      : states.find(item => item[0] === filters.state);

    country = countries.find(item => item[0] === "BR");
  } else if (filters.country !== "aleatorio") {
    country = countries.find(item => item[0] === filters.country);
  } else {
    country = randomItem(countries);
  }

  const templatePool = templates.filter(item =>
    item.type === type || type === "combinado"
  );

  const template = randomItem(templatePool.length ? templatePool : templates);

  const attributePool = attributes.filter(item => {
    const matchesType = item.types.includes(type) || type === "combinado";
    const matchesDifficulty = item.difficulty.includes(difficulty);
    const matchesBux = filters.allowBux || !item.bux;

    return matchesType && matchesDifficulty && matchesBux;
  });

  const fallbackAttributes = attributes.filter(item =>
    item.difficulty.includes(difficulty) && (filters.allowBux || !item.bux)
  );

  const attribute = randomItem(
    attributePool.length ? attributePool :
    fallbackAttributes.length ? fallbackAttributes :
    attributes.filter(item => !item.bux)
  );

  let formation = filters.formation === "aleatorio"
    ? randomItem(formations)
    : filters.formation;

  let mentality = filters.mentality === "aleatorio"
    ? randomItem(mentalities)
    : mentalities.find(item => item.id === filters.mentality);

  let pressure = filters.pressure === "aleatorio"
    ? randomItem(pressures)
    : pressures.find(item => item.id === filters.pressure);

  const rulePool = shuffle(specialRules);
  const selectedRules = [];

  for (const rule of rulePool) {
    if (selectedRules.length >= filters.rulesCount) break;

    if (selectedRules.some(item => item.id === "age30" && rule.id === "under23")) continue;
    if (selectedRules.some(item => item.id === "under23" && rule.id === "age30")) continue;
    if (selectedRules.some(item => item.id === "stay" && rule.id === "biggerClub")) continue;
    if (selectedRules.some(item => item.id === "biggerClub" && rule.id === "stay")) continue;
    if (selectedRules.some(item => item.id === "keepBest" && rule.id === "sellStar")) continue;
    if (selectedRules.some(item => item.id === "sellStar" && rule.id === "keepBest")) continue;
    if (selectedRules.some(item => item.id === "transferBan" && rule.id === "noFree")) continue;

    selectedRules.push(rule);
  }

  const objectivePool = objectives.filter(item =>
    item.difficulty.includes(difficulty)
  );

  const objective = randomItem(objectivePool.length ? objectivePool : objectives);

  const buxRequired = type === "cor" || attribute.bux;

  currentChallenge = {
    id: Date.now(),
    title: template.name,
    description: template.description,
    type,
    difficulty,
    country,
    state,
    formation,
    mentality: mentality.name,
    pressure: pressure.name,
    attribute,
    objective,
    rules: selectedRules,
    buxRequired,
    createdAt: new Date().toLocaleDateString("pt-BR")
  };

  renderChallenge(currentChallenge);
  showToast("Seu novo desafio foi gerado!");
}

function renderChallenge(challenge) {
  document.getElementById("emptyState").classList.add("hidden");
  document.getElementById("challengeCard").classList.remove("hidden");

  document.getElementById("challengeTitle").textContent = challenge.title;
  document.getElementById("challengeDescription").textContent = challenge.description;

  const badge = document.getElementById("difficultyBadge");
  badge.textContent = challenge.difficulty.toUpperCase();
  badge.className = "difficulty-badge badge-" + challenge.difficulty;

  let locationText = "";

  if (challenge.state) {
    locationText = "🇧🇷 Brasil · Estado: " + challenge.state[1] +
      " (" + challenge.state[0] + ")";
  } else if (challenge.country) {
    locationText = challenge.country[1];
  }

  document.getElementById("challengeLocation").textContent = "📍 " + locationText;

  document.getElementById("attrDef").textContent = challenge.attribute.def;
  document.getElementById("attrMid").textContent = challenge.attribute.mid;
  document.getElementById("attrAtt").textContent = challenge.attribute.att;
  document.getElementById("attributeNote").textContent = challenge.attribute.note;

  document.getElementById("formationResult").textContent = challenge.formation;
  document.getElementById("mentalityResult").textContent = challenge.mentality;
  document.getElementById("pressureResult").textContent = challenge.pressure;

  document.getElementById("objectiveResult").textContent = challenge.objective.text;

  const rulesList = document.getElementById("rulesResult");
  rulesList.innerHTML = "";

  challenge.rules.forEach(rule => {
    const li = document.createElement("li");
    li.textContent = rule.text;
    rulesList.appendChild(li);
  });

  document.getElementById("buxWarning").classList.toggle("hidden", !challenge.buxRequired);

  document.getElementById("challengeCard").scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}

function challengeToText(challenge) {
  const location = challenge.state
    ? "Brasil - " + challenge.state[1]
    : challenge.country ? challenge.country[1] : "Aleatório";

  return `⚽ WSC CAREER GENERATOR

${challenge.title}
Dificuldade: ${challenge.difficulty.toUpperCase()}

${challenge.description}

Local: ${location}

PERFIL DO ELENCO
Defesa: ${challenge.attribute.def}
Meio-campo: ${challenge.attribute.mid}
Ataque: ${challenge.attribute.att}

Formação: ${challenge.formation}
Mentalidade: ${challenge.mentality}
Pressão: ${challenge.pressure}

OBJETIVO
${challenge.objective.text}

REGRAS
${challenge.rules.map((rule, index) => `${index + 1}. ${rule.text}`).join("\n")}

Pode exigir Bux: ${challenge.buxRequired ? "Sim" : "Não"}`;
}

async function copyChallenge() {
  if (!currentChallenge) return;

  try {
    await navigator.clipboard.writeText(challengeToText(currentChallenge));
    showToast("Desafio copiado!");
  } catch (error) {
    showToast("Não foi possível copiar automaticamente.");
  }
}

function getSavedCareers() {
  try {
    return JSON.parse(localStorage.getItem("wscCareers")) || [];
  } catch {
    return [];
  }
}

function saveCareers(careers) {
  localStorage.setItem("wscCareers", JSON.stringify(careers));
  updateCareerCount();
}

function saveChallenge() {
  if (!currentChallenge) return;

  const careers = getSavedCareers();

  const alreadySaved = careers.some(item =>
    item.id === currentChallenge.id
  );

  if (alreadySaved) {
    showToast("Esse desafio já está salvo.");
    return;
  }

  careers.unshift({
    ...currentChallenge,
    status: "Não iniciada",
    acceptedAt: new Date().toLocaleDateString("pt-BR")
  });

  saveCareers(careers);
  renderCareers();
  showToast("Desafio adicionado às suas carreiras!");
}

function updateCareerCount() {
  document.getElementById("careerCount").textContent = getSavedCareers().length;
}

function renderCareers() {
  const careers = getSavedCareers();
  const list = document.getElementById("careersList");

  document.getElementById("statTotal").textContent = careers.length;
  document.getElementById("statProgress").textContent =
    careers.filter(item => item.status === "Em andamento").length;
  document.getElementById("statCompleted").textContent =
    careers.filter(item => item.status === "Concluída").length;

  list.innerHTML = "";

  if (!careers.length) {
    list.innerHTML = `
      <div class="empty-careers">
        <h3>Nenhuma carreira salva ainda</h3>
        <p>Gere um desafio e clique em "Aceitar desafio" para começar seu histórico.</p>
      </div>
    `;
    return;
  }

  careers.forEach(career => {
    const article = document.createElement("article");
    article.className = "career-item";

    const title = document.createElement("h3");
    title.textContent = career.title;

    const date = document.createElement("p");
    date.textContent = "Aceito em " + career.acceptedAt;

    const description = document.createElement("p");
    description.textContent = career.description;

    const meta = document.createElement("div");
    meta.className = "career-meta";

    const status = document.createElement("select");
    status.setAttribute("aria-label", "Status da carreira");

    ["Não iniciada", "Em andamento", "Concluída", "Abandonada"].forEach(value => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      status.appendChild(option);
    });

    status.value = career.status;

    status.addEventListener("change", () => {
      const updated = getSavedCareers().map(item =>
        item.id === career.id ? { ...item, status: status.value } : item
      );

      saveCareers(updated);
      renderCareers();
    });

    const actions = document.createElement("div");

    const copyButton = document.createElement("button");
    copyButton.className = "copy-career-btn";
    copyButton.textContent = "▣ Copiar";
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(challengeToText(career));
        showToast("Carreira copiada!");
      } catch {
        showToast("Não foi possível copiar.");
      }
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Excluir";
    deleteButton.addEventListener("click", () => {
      if (!confirm("Tem certeza que deseja excluir esta carreira?")) return;

      saveCareers(getSavedCareers().filter(item => item.id !== career.id));
      renderCareers();
      showToast("Carreira excluída.");
    });

    actions.append(copyButton, deleteButton);
    actions.style.display = "flex";
    actions.style.gap = "7px";

    meta.append(status, actions);
    article.append(title, date, description, meta);
    list.appendChild(article);
  });
}

function showPage(page) {
  const generatorPage = document.getElementById("generatorPage");
  const careersPage = document.getElementById("careersPage");

  const navGenerator = document.getElementById("navGenerator");
  const navCareers = document.getElementById("navCareers");

  const showingGenerator = page === "generator";

  generatorPage.classList.toggle("hidden", !showingGenerator);
  careersPage.classList.toggle("hidden", showingGenerator);

  navGenerator.classList.toggle("active", showingGenerator);
  navCareers.classList.toggle("active", !showingGenerator);

  if (!showingGenerator) renderCareers();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

initialize();
