const countries = [
  ["BR", "🇧🇷 Brasil"], ["EN", "🏴 Inglaterra"], ["ES", "🇪🇸 Espanha"],
  ["DE", "🇩🇪 Alemanha"], ["IT", "🇮🇹 Itália"], ["FR", "🇫🇷 França"],
  ["PT", "🇵🇹 Portugal"], ["NL", "🇳🇱 Holanda"], ["AR", "🇦🇷 Argentina"],
  ["TR", "🇹🇷 Turquia"], ["BE", "🇧🇪 Bélgica"], ["SC", "🏴 Escócia"],
  ["GR", "🇬🇷 Grécia"], ["MX", "🇲🇽 México"], ["US", "🇺🇸 Estados Unidos"],
  ["JP", "🇯🇵 Japão"], ["KR", "🇰🇷 Coreia do Sul"], ["SA", "🇸🇦 Arábia Saudita"],
  ["CO", "🇨🇴 Colômbia"], ["CL", "🇨🇱 Chile"], ["UY", "🇺🇾 Uruguai"],
  ["PL", "🇵🇱 Polônia"], ["AT", "🇦🇹 Áustria"], ["CH", "🇨🇭 Suíça"],
  ["SE", "🇸🇪 Suécia"], ["NO", "🇳🇴 Noruega"], ["DK", "🇩🇰 Dinamarca"],
  ["AU", "🇦🇺 Austrália"], ["EG", "🇪🇬 Egito"], ["MA", "🇲🇦 Marrocos"],
  ["DZ", "🇩🇿 Argélia"], ["AL", "🇦🇱 Albânia"], ["AD", "🇦🇩 Andorra"],
  ["AO", "🇦🇴 Angola"], ["AM", "🇦🇲 Armênia"], ["AZ", "🇦🇿 Azerbaijão"],
  ["BH", "🇧🇭 Bahrein"], ["BY", "🇧🇾 Belarus"], ["BO", "🇧🇴 Bolívia"],
  ["BA", "🇧🇦 Bósnia e Herzegovina"], ["BW", "🇧🇼 Botsuana"],
  ["BG", "🇧🇬 Bulgária"], ["CM", "🇨🇲 Camarões"], ["CA", "🇨🇦 Canadá"],
  ["CN", "🇨🇳 China"], ["CR", "🇨🇷 Costa Rica"], ["CI", "🇨🇮 Costa do Marfim"],
  ["HR", "🇭🇷 Croácia"], ["CY", "🇨🇾 Chipre"], ["CZ", "🇨🇿 República Tcheca"],
  ["CD", "🇨🇩 República Democrática do Congo"], ["EC", "🇪🇨 Equador"],
  ["SV", "🇸🇻 El Salvador"], ["EE", "🇪🇪 Estônia"], ["FI", "🇫🇮 Finlândia"],
  ["GE", "🇬🇪 Geórgia"], ["GH", "🇬🇭 Gana"], ["GI", "🇬🇮 Gibraltar"],
  ["GT", "🇬🇹 Guatemala"], ["GN", "🇬🇳 Guiné"], ["HN", "🇭🇳 Honduras"],
  ["HK", "🇭🇰 Hong Kong"], ["HU", "🇭🇺 Hungria"], ["IS", "🇮🇸 Islândia"],
  ["IN", "🇮🇳 Índia"], ["ID", "🇮🇩 Indonésia"], ["IR", "🇮🇷 Irã"],
  ["IQ", "🇮🇶 Iraque"], ["IE", "🇮🇪 Irlanda"], ["IL", "🇮🇱 Israel"],
  ["KZ", "🇰🇿 Cazaquistão"], ["KE", "🇰🇪 Quênia"], ["XK", "🇽🇰 Kosovo"],
  ["KW", "🇰🇼 Kuwait"], ["LV", "🇱🇻 Letônia"], ["LI", "🇱🇮 Liechtenstein"],
  ["LT", "🇱🇹 Lituânia"], ["LU", "🇱🇺 Luxemburgo"],
  ["MK", "🇲🇰 Macedônia do Norte"], ["MY", "🇲🇾 Malásia"], ["ML", "🇲🇱 Mali"],
  ["MT", "🇲🇹 Malta"], ["MD", "🇲🇩 Moldávia"], ["ME", "🇲🇪 Montenegro"],
  ["MM", "🇲🇲 Mianmar"], ["NZ", "🇳🇿 Nova Zelândia"], ["NG", "🇳🇬 Nigéria"],
  ["NI", "🇬🇧 Irlanda do Norte"], ["PA", "🇵🇦 Panamá"], ["PY", "🇵🇾 Paraguai"],
  ["PE", "🇵🇪 Peru"], ["PH", "🇵🇭 Filipinas"], ["PG", "🇵🇬 Papua-Nova Guiné"],
  ["RO", "🇷🇴 Romênia"], ["RU", "🇷🇺 Rússia"], ["SM", "🇸🇲 San Marino"],
  ["SN", "🇸🇳 Senegal"], ["RS", "🇷🇸 Sérvia"], ["SG", "🇸🇬 Singapura"],
  ["SK", "🇸🇰 Eslováquia"], ["SI", "🇸🇮 Eslovênia"],
  ["ZA", "🇿🇦 África do Sul"], ["SB", "🇸🇧 Ilhas Salomão"],
  ["SD", "🇸🇩 Sudão"], ["PF", "🇵🇫 Taiti"], ["TJ", "🇹🇯 Tajiquistão"],
  ["TZ", "🇹🇿 Tanzânia"], ["TH", "🇹🇭 Tailândia"], ["TN", "🇹🇳 Tunísia"],
  ["AE", "🇦🇪 Emirados Árabes Unidos"], ["UG", "🇺🇬 Uganda"],
  ["UA", "🇺🇦 Ucrânia"], ["UZ", "🇺🇿 Uzbequistão"],
  ["VE", "🇻🇪 Venezuela"], ["VN", "🇻🇳 Vietnã"],
  ["WA", "🏴 País de Gales"], ["ZM", "🇿🇲 Zâmbia"]
];

const states = [
  ["AC", "Acre"], ["AP", "Amapá"], ["AM", "Amazonas"],
  ["PA", "Pará"], ["RO", "Rondônia"], ["RR", "Roraima"],
  ["TO", "Tocantins"], ["AL", "Alagoas"], ["BA", "Bahia"],
  ["CE", "Ceará"], ["MA", "Maranhão"], ["PB", "Paraíba"],
  ["PE", "Pernambuco"], ["PI", "Piauí"], ["RN", "Rio Grande do Norte"],
  ["SE", "Sergipe"], ["GO", "Goiás"], ["MT", "Mato Grosso"],
  ["MS", "Mato Grosso do Sul"], ["DF", "Distrito Federal"],
  ["ES", "Espírito Santo"], ["MG", "Minas Gerais"],
  ["RJ", "Rio de Janeiro"], ["SP", "São Paulo"],
  ["PR", "Paraná"], ["RS", "Rio Grande do Sul"],
  ["SC", "Santa Catarina"]
];

const formations = [
  "4-4-2", "4-3-3", "3-4-3", "3-5-2", "4-5-1",
  "4-2-3-1", "5-3-2", "5-4-1", "6-3-1",
  "4-2-4", "5-2-3", "3-2-4-1"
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

/*
 * Todos os atributos utilizam limites máximos.
 * O jogador pode escolher qualquer clube que respeite os três limites,
 * sem precisar encontrar um clube com overall mínimo específico.
 */
const attributes = [
  {
    name: "Reconstrução Total",
    types: ["reconstrucao", "jovens"],
    difficulty: ["dificil", "insano"],
    def: "Até 55",
    mid: "Até 55",
    att: "Até 55",
    note: "Elenco extremamente limitado. Evolução paciente será fundamental.",
    bux: false
  },
  {
    name: "Clube Modesto",
    types: ["reconstrucao", "jovens"],
    difficulty: ["facil", "medio", "dificil"],
    def: "Até 60",
    mid: "Até 60",
    att: "Até 60",
    note: "Uma equipe modesta que precisa crescer com planejamento.",
    bux: false
  },
  {
    name: "Projeto em Desenvolvimento",
    types: ["reconstrucao", "combinado"],
    difficulty: ["facil", "medio"],
    def: "Até 62",
    mid: "Até 65",
    att: "Até 62",
    note: "Um projeto em construção, com espaço para desenvolver o elenco.",
    bux: false
  },
  {
    name: "Clube Equilibrado",
    types: ["conquista", "combinado"],
    difficulty: ["facil", "medio"],
    def: "Até 65",
    mid: "Até 65",
    att: "Até 65",
    note: "Equipe equilibrada, com margem para crescer.",
    bux: false
  },
  {
    name: "Meio-Campo Organizado",
    types: ["tatico", "defensivo", "combinado"],
    difficulty: ["facil", "medio"],
    def: "Até 62",
    mid: "Até 70",
    att: "Até 65",
    note: "Um meio-campo mais forte será a base do seu projeto.",
    bux: false
  },
  {
    name: "Muralha de Ferro",
    types: ["defensivo"],
    difficulty: ["medio", "dificil"],
    def: "Até 75",
    mid: "Até 65",
    att: "Até 60",
    note: "Defesa sólida, mas o setor ofensivo precisa de atenção.",
    bux: true
  },
  {
    name: "Defesa Sólida",
    types: ["defensivo", "tatico"],
    difficulty: ["medio", "dificil"],
    def: "Até 72",
    mid: "Até 68",
    att: "Até 65",
    note: "Uma equipe que prioriza a segurança defensiva e o equilíbrio.",
    bux: false
  },
  {
    name: "Esquadrão Ofensivo",
    types: ["ofensivo"],
    difficulty: ["medio", "dificil"],
    def: "Até 65",
    mid: "Até 72",
    att: "Até 78",
    note: "Um ataque poderoso com uma defesa que precisa de ajustes.",
    bux: true
  },
  {
    name: "Ataque Imparável",
    types: ["ofensivo"],
    difficulty: ["facil", "medio"],
    def: "Até 62",
    mid: "Até 70",
    att: "Até 75",
    note: "Um time construído para priorizar o poder ofensivo.",
    bux: false
  },
  {
    name: "Engenharia no Meio",
    types: ["tatico"],
    difficulty: ["medio", "dificil"],
    def: "Até 65",
    mid: "Até 75",
    att: "Até 65",
    note: "Controle do meio-campo será sua principal arma.",
    bux: true
  },
  {
    name: "Gigante Adormecido",
    types: ["conquista"],
    difficulty: ["facil", "medio", "dificil"],
    def: "Até 72",
    mid: "Até 72",
    att: "Até 72",
    note: "Clube tradicional que busca recuperar seu protagonismo.",
    bux: true
  },
  {
    name: "Equipe Competitiva",
    types: ["conquista", "combinado"],
    difficulty: ["medio", "dificil"],
    def: "Até 70",
    mid: "Até 70",
    att: "Até 70",
    note: "Um elenco competitivo que pode brigar por objetivos importantes.",
    bux: false
  },
  {
    name: "Potencial de Elite",
    types: ["conquista", "ofensivo", "combinado"],
    difficulty: ["dificil", "insano"],
    def: "Até 75",
    mid: "Até 78",
    att: "Até 80",
    note: "Um elenco de alto nível, preparado para grandes desafios.",
    bux: true
  },
  {
    name: "Elenco de Elite",
    types: ["conquista", "combinado"],
    difficulty: ["dificil", "insano"],
    def: "Até 80",
    mid: "Até 80",
    att: "Até 80",
    note: "Um elenco muito forte. A cobrança por títulos será elevada.",
    bux: true
  },
  {
    name: "Defesa de Elite",
    types: ["defensivo", "tatico"],
    difficulty: ["dificil", "insano"],
    def: "Até 80",
    mid: "Até 72",
    att: "Até 68",
    note: "Uma defesa de alto nível será o diferencial da equipe.",
    bux: true
  },
  {
    name: "Ataque de Elite",
    types: ["ofensivo"],
    difficulty: ["dificil", "insano"],
    def: "Até 68",
    mid: "Até 78",
    att: "Até 80",
    note: "Um ataque de elite será responsável por decidir os jogos.",
    bux: true
  },
  {
    name: "Equilíbrio Avançado",
    types: ["conquista", "combinado", "tatico"],
    difficulty: ["dificil", "insano"],
    def: "Até 75",
    mid: "Até 75",
    att: "Até 75",
    note: "Um elenco forte e equilibrado em todos os setores.",
    bux: true
  },
  {
    name: "Projeto Jovem",
    types: ["jovens", "reconstrucao"],
    difficulty: ["facil", "medio"],
    def: "Até 62",
    mid: "Até 65",
    att: "Até 68",
    note: "Construa uma equipe competitiva apostando no desenvolvimento.",
    bux: false
  },
  {
    name: "Força pelos Flancos",
    types: ["ofensivo", "tatico"],
    difficulty: ["medio", "dificil"],
    def: "Até 68",
    mid: "Até 72",
    att: "Até 75",
    note: "Um elenco com boa capacidade ofensiva e força no meio-campo.",
    bux: false
  }
];

/*
 * Lista manual de clubes conhecidos dos dez países escolhidos.
 * A divisão de cada equipe pode mudar conforme a temporada e a versão
 * do Data Pack instalada.
 */
const clubs = [
  { name: "Flamengo", country: "BR" },
  { name: "Palmeiras", country: "BR" },
  { name: "Corinthians", country: "BR" },
  { name: "São Paulo", country: "BR" },
  { name: "Santos", country: "BR" },
  { name: "Grêmio", country: "BR" },
  { name: "Internacional", country: "BR" },
  { name: "Cruzeiro", country: "BR" },
  { name: "Atlético Mineiro", country: "BR" },
  { name: "Botafogo", country: "BR" },
  { name: "Vasco da Gama", country: "BR" },
  { name: "Fluminense", country: "BR" },
  { name: "Bahia", country: "BR" },
  { name: "Athletico Paranaense", country: "BR" },
  { name: "Coritiba", country: "BR" },
  { name: "Sport", country: "BR" },
  { name: "Ceará", country: "BR" },
  { name: "Goiás", country: "BR" },
  { name: "Vitória", country: "BR" },
  { name: "América Mineiro", country: "BR" },

  { name: "Manchester City", country: "EN" },
  { name: "Manchester United", country: "EN" },
  { name: "Liverpool", country: "EN" },
  { name: "Arsenal", country: "EN" },
  { name: "Chelsea", country: "EN" },
  { name: "Tottenham", country: "EN" },
  { name: "Newcastle United", country: "EN" },
  { name: "Aston Villa", country: "EN" },
  { name: "Everton", country: "EN" },
  { name: "West Ham", country: "EN" },
  { name: "Leicester City", country: "EN" },
  { name: "Leeds United", country: "EN" },
  { name: "Southampton", country: "EN" },
  { name: "Norwich City", country: "EN" },
  { name: "Middlesbrough", country: "EN" },
  { name: "West Bromwich", country: "EN" },
  { name: "Coventry City", country: "EN" },

  { name: "Real Madrid", country: "ES" },
  { name: "Barcelona", country: "ES" },
  { name: "Atlético de Madrid", country: "ES" },
  { name: "Sevilla", country: "ES" },
  { name: "Valencia", country: "ES" },
  { name: "Villarreal", country: "ES" },
  { name: "Athletic Bilbao", country: "ES" },
  { name: "Real Sociedad", country: "ES" },
  { name: "Real Betis", country: "ES" },
  { name: "Espanyol", country: "ES" },
  { name: "Girona", country: "ES" },
  { name: "Deportivo La Coruña", country: "ES" },
  { name: "Real Zaragoza", country: "ES" },
  { name: "Levante", country: "ES" },

  { name: "Bayern de Munique", country: "DE" },
  { name: "Borussia Dortmund", country: "DE" },
  { name: "Bayer Leverkusen", country: "DE" },
  { name: "RB Leipzig", country: "DE" },
  { name: "Stuttgart", country: "DE" },
  { name: "Eintracht Frankfurt", country: "DE" },
  { name: "Schalke 04", country: "DE" },
  { name: "Hamburgo", country: "DE" },
  { name: "Hertha Berlim", country: "DE" },
  { name: "Hannover 96", country: "DE" },
  { name: "Werder Bremen", country: "DE" },
  { name: "Borussia Mönchengladbach", country: "DE" },

  { name: "Inter de Milão", country: "IT" },
  { name: "Milan", country: "IT" },
  { name: "Juventus", country: "IT" },
  { name: "Napoli", country: "IT" },
  { name: "Roma", country: "IT" },
  { name: "Lazio", country: "IT" },
  { name: "Atalanta", country: "IT" },
  { name: "Fiorentina", country: "IT" },
  { name: "Torino", country: "IT" },
  { name: "Sampdoria", country: "IT" },
  { name: "Palermo", country: "IT" },
  { name: "Parma", country: "IT" },
  { name: "Genoa", country: "IT" },
  { name: "Bologna", country: "IT" },

  { name: "Paris Saint-Germain", country: "FR" },
  { name: "Olympique de Marseille", country: "FR" },
  { name: "Olympique Lyonnais", country: "FR" },
  { name: "Monaco", country: "FR" },
  { name: "Lille", country: "FR" },
  { name: "Rennes", country: "FR" },
  { name: "Nice", country: "FR" },
  { name: "Bordeaux", country: "FR" },
  { name: "Saint-Étienne", country: "FR" },
  { name: "Nantes", country: "FR" },
  { name: "Lens", country: "FR" },
  { name: "Montpellier", country: "FR" },

  { name: "Benfica", country: "PT" },
  { name: "Porto", country: "PT" },
  { name: "Sporting CP", country: "PT" },
  { name: "Braga", country: "PT" },
  { name: "Vitória de Guimarães", country: "PT" },
  { name: "Boavista", country: "PT" },
  { name: "Académica", country: "PT" },
  { name: "Marítimo", country: "PT" },
  { name: "Belenenses", country: "PT" },

  { name: "Ajax", country: "NL" },
  { name: "PSV Eindhoven", country: "NL" },
  { name: "Feyenoord", country: "NL" },
  { name: "AZ Alkmaar", country: "NL" },
  { name: "Twente", country: "NL" },
  { name: "Utrecht", country: "NL" },
  { name: "Heerenveen", country: "NL" },
  { name: "Groningen", country: "NL" },
  { name: "Vitesse", country: "NL" },

  { name: "Boca Juniors", country: "AR" },
  { name: "River Plate", country: "AR" },
  { name: "Racing Club", country: "AR" },
  { name: "Independiente", country: "AR" },
  { name: "San Lorenzo", country: "AR" },
  { name: "Estudiantes", country: "AR" },
  { name: "Vélez Sarsfield", country: "AR" },
  { name: "Rosario Central", country: "AR" },
  { name: "Newell's Old Boys", country: "AR" },
  { name: "Lanús", country: "AR" },

  { name: "Galatasaray", country: "TR" },
  { name: "Fenerbahçe", country: "TR" },
  { name: "Beşiktaş", country: "TR" },
  { name: "Trabzonspor", country: "TR" },
  { name: "Başakşehir", country: "TR" },
  { name: "Bursaspor", country: "TR" },
  { name: "Sivasspor", country: "TR" },
  { name: "Göztepe", country: "TR" },
  { name: "Samsunspor", country: "TR" }
];

const specialRules = [
  { id: "age30", text: "Não contratar jogadores com mais de 30 anos." },
  { id: "under23", text: "Contratar apenas jogadores com 23 anos ou menos." },
  { id: "academy", text: "Promover pelo menos dois jovens da base por temporada." },
  { id: "academyOnly", text: "A partir da terceira temporada, priorizar jogadores revelados pela base." },
  { id: "nationality", text: "Não contratar jogadores estrangeiros durante toda a carreira." },
  { id: "keepBest", text: "Não vender os três jogadores de maior overall na primeira temporada." },
  { id: "sellStar", text: "Vender um dos seus melhores jogadores ao receber proposta de clube superior." },
  { id: "noFree", text: "Não contratar jogadores sem contrato." },
  { id: "noLoans", text: "Não utilizar jogadores por empréstimo." },
  { id: "stay", text: "Permanecer no mesmo clube por no mínimo três temporadas." },
  { id: "biggerClub", text: "Aceitar a primeira proposta oficial de um clube de nível superior." },
  { id: "overall", text: "Nunca contratar um jogador com overall maior que seu melhor atleta atual." },
  { id: "transferBan", text: "Não contratar nenhum jogador durante a primeira temporada." },
  { id: "balance", text: "Encerrar todas as janelas de transferência com saldo positivo." },
  { id: "squad", text: "Manter um elenco com no máximo 22 jogadores." },
  { id: "domesticOnly", text: "Contratar somente jogadores que atuem no mesmo país do seu clube." },
  { id: "maxThree", text: "Realizar no máximo três contratações por temporada." },
  { id: "oneWindow", text: "Contratar no máximo um jogador por janela de transferências." },
  { id: "sell32", text: "Negociar pelo menos um jogador acima de 32 anos ao fim de cada temporada." },
  { id: "captain", text: "Manter o mesmo capitão durante toda a temporada." },
  { id: "youngStarter", text: "Ter pelo menos um jogador com 21 anos ou menos entre os titulares." },
  { id: "nationalStarters", text: "Escalar pelo menos cinco jogadores nacionais entre os titulares." },
  { id: "rival", text: "Não contratar jogadores que estejam em clubes rivais diretos." },
  { id: "noRepeat", text: "Não contratar dois jogadores da mesma posição na mesma janela." },
  { id: "rotation", text: "Dar oportunidade a pelo menos 16 jogadores diferentes durante a temporada." }
];

const objectives = [
  {
    text: "Conquistar o campeonato nacional da primeira divisão em até cinco temporadas.",
    difficulty: ["medio", "dificil"]
  },
  {
    text: "Levar um clube de divisão inferior até a elite nacional e garantir sua permanência.",
    difficulty: ["facil", "medio"]
  },
  {
    text: "Conquistar a Copa Nacional com um clube fora do grupo dos favoritos.",
    difficulty: ["facil", "medio"]
  },
  {
    text: "Classificar o clube para a principal competição continental.",
    difficulty: ["facil", "medio"]
  },
  {
    text: "Conquistar o título da principal competição continental.",
    difficulty: ["dificil", "insano"]
  },
  {
    text: "Conquistar dois títulos nacionais consecutivos.",
    difficulty: ["medio", "dificil"]
  },
  {
    text: "Conquistar um título relevante utilizando a maioria de jogadores da base entre os titulares.",
    difficulty: ["dificil", "insano"]
  },
  {
    text: "Conquistar títulos em duas divisões diferentes com o mesmo clube.",
    difficulty: ["medio", "dificil"]
  },
  {
    text: "Vencer Liga Nacional, Copa Nacional e Copa Continental na mesma temporada.",
    difficulty: ["insano"]
  },
  {
    text: "Conquistar um campeonato nacional de forma invicta ou com no máximo uma derrota.",
    difficulty: ["insano"]
  },
  {
    text: "Conquistar a primeira divisão nacional utilizando somente jogadores com até 25 anos como titulares.",
    difficulty: ["dificil", "insano"]
  },
  {
    text: "Levar um clube recém-promovido a uma vaga em competição continental.",
    difficulty: ["medio", "dificil"]
  },
  {
    text: "Conquistar três títulos nacionais com o mesmo clube.",
    difficulty: ["dificil", "insano"]
  },
  {
    text: "Vencer uma copa nacional sem perder nenhuma partida durante a campanha.",
    difficulty: ["medio", "dificil"]
  },
  {
    text: "Transformar o pior ataque da liga em um dos três melhores da competição.",
    difficulty: ["facil", "medio"]
  },
  {
    text: "Terminar uma temporada entre os quatro primeiros colocados do campeonato nacional.",
    difficulty: ["facil", "medio"]
  },
  {
    text: "Conquistar um título nacional depois de começar a temporada fora do grupo dos favoritos.",
    difficulty: ["medio", "dificil"]
  },
  {
    text: "Vencer um campeonato nacional utilizando pelo menos oito jogadores diferentes como titulares ao longo da temporada.",
    difficulty: ["medio", "dificil"]
  },
  {
    text: "Conquistar um título continental com um clube que nunca venceu essa competição.",
    difficulty: ["dificil", "insano"]
  },
  {
    text: "Construir uma sequência de dez partidas oficiais sem derrota.",
    difficulty: ["facil", "medio"]
  }
];

let currentChallenge = null;
let toastTimer = null;

function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function shuffle(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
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

function getCountryByCode(code) {
  return countries.find(item => item[0] === code) || null;
}

function getCompatibleClubs(countryCode) {
  if (countryCode === "aleatorio") {
    return clubs;
  }

  return clubs.filter(club => club.country === countryCode);
}

function getSelectedRules(quantity) {
  const selectedRules = [];
  const rulePool = shuffle(specialRules);

  const conflicts = {
    age30: ["under23"],
    under23: ["age30"],
    stay: ["biggerClub"],
    biggerClub: ["stay"],
    keepBest: ["sellStar"],
    sellStar: ["keepBest"],
    transferBan: ["noFree"],
    noFree: ["transferBan"],
    maxThree: ["oneWindow"],
    oneWindow: ["maxThree"]
  };

  for (const rule of rulePool) {
    if (selectedRules.length >= quantity) {
      break;
    }

    const hasConflict = selectedRules.some(selected => {
      return (conflicts[selected.id] || []).includes(rule.id);
    });

    if (hasConflict) {
      continue;
    }

    selectedRules.push(rule);
  }

  return selectedRules;
}

function generateChallenge() {
  const filters = getFilters();

  let type = filters.type;

  if (type === "clube" && !filters.allowBux) {
    showToast("Ative a opção Bux para liberar desafios com clubes específicos.");
    return;
  }

  if (filters.state !== "aleatorio" && type === "aleatorio") {
    type = "estado";
  }

  if (
    filters.country !== "aleatorio" &&
    filters.country !== "BR" &&
    type === "aleatorio"
  ) {
    type = "reconstrucao";
  }

  if (type === "aleatorio") {
    const possibleTypes = [
      "reconstrucao",
      "conquista",
      "jovens",
      "defensivo",
      "ofensivo",
      "tatico",
      "combinado"
    ];

    if (filters.allowBux) {
      possibleTypes.push("cor", "clube");
    }

    type = randomItem(possibleTypes);
  }

  if ((type === "cor" || type === "clube") && !filters.allowBux) {
    showToast("Ative a opção Bux para liberar esse desafio.");
    return;
  }

  const difficulty = filters.difficulty === "aleatorio"
    ? randomItem(["facil", "medio", "dificil", "insano"])
    : filters.difficulty;

  let country = null;
  let state = null;
  let selectedClub = null;

  if (type === "clube") {
    const compatibleClubs = getCompatibleClubs(filters.country);

    if (!compatibleClubs.length) {
      showToast("Não há clubes cadastrados para esse país na lista de desafios específicos. Escolha um dos dez países principais.");
      return;
    }

    selectedClub = randomItem(compatibleClubs);
    country = getCountryByCode(selectedClub.country);
  } else if (type === "estado" || filters.state !== "aleatorio") {
    state = filters.state === "aleatorio"
      ? randomItem(states)
      : states.find(item => item[0] === filters.state);

    country = getCountryByCode("BR");
  } else if (filters.country !== "aleatorio") {
    country = getCountryByCode(filters.country);
  } else {
    country = randomItem(countries);
  }

  const templatePool = templates.filter(item => {
    return item.type === type || type === "combinado";
  });

  let template = randomItem(templatePool.length ? templatePool : templates);

  if (type === "clube") {
    template = {
      name: "Assuma o " + selectedClub.name,
      type: "clube",
      description: "Você recebeu a missão de comandar o " + selectedClub.name + ". Assuma o clube, construa uma equipe competitiva e leve essa camisa a grandes conquistas."
    };
  }

  const attributePool = attributes.filter(item => {
    const matchesType = item.types.includes(type) || type === "combinado";
    const matchesDifficulty = item.difficulty.includes(difficulty);
    const matchesBux = filters.allowBux || !item.bux;

    return matchesType && matchesDifficulty && matchesBux;
  });

  const fallbackAttributes = attributes.filter(item => {
    return item.difficulty.includes(difficulty) && (filters.allowBux || !item.bux);
  });

  const availableAttributes = attributePool.length
    ? attributePool
    : fallbackAttributes.length
      ? fallbackAttributes
      : attributes.filter(item => !item.bux);

  const attribute = type === "clube" ? null : randomItem(availableAttributes);

  const formation = filters.formation === "aleatorio"
    ? randomItem(formations)
    : filters.formation;

  const mentality = filters.mentality === "aleatorio"
    ? randomItem(mentalities)
    : mentalities.find(item => item.id === filters.mentality);

  const pressure = filters.pressure === "aleatorio"
    ? randomItem(pressures)
    : pressures.find(item => item.id === filters.pressure);

  const selectedRules = getSelectedRules(filters.rulesCount);

  const objectivePool = objectives.filter(item => {
    return item.difficulty.includes(difficulty);
  });

  const objective = randomItem(objectivePool.length ? objectivePool : objectives);

  const buxRequired = type === "cor" || type === "clube" || Boolean(attribute && attribute.bux);

  currentChallenge = {
    id: Date.now(),
    title: template.name,
    description: template.description,
    type,
    difficulty,
    country,
    state,
    club: selectedClub,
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

  const attributesBox = document.getElementById("attributesBox");
  const clubBox = document.getElementById("clubBox");

  if (challenge.club) {
    attributesBox.classList.add("hidden");
    clubBox.classList.remove("hidden");
    document.getElementById("clubResult").textContent = challenge.club.name;
  } else {
    attributesBox.classList.remove("hidden");
    clubBox.classList.add("hidden");

    document.getElementById("attrDef").textContent = challenge.attribute.def;
    document.getElementById("attrMid").textContent = challenge.attribute.mid;
    document.getElementById("attrAtt").textContent = challenge.attribute.att;
    document.getElementById("attributeNote").textContent = challenge.attribute.note;
  }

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
    : challenge.country
      ? challenge.country[1]
      : "Aleatório";

  let teamInfo = "";

  if (challenge.club) {
    teamInfo = "CLUBE DEFINIDO\n" + challenge.club.name;
  } else if (challenge.attribute) {
    teamInfo = `INICIE EM UM TIME DE ATÉ:
Defesa: ${challenge.attribute.def}
Meio-campo: ${challenge.attribute.mid}
Ataque: ${challenge.attribute.att}

Observação: ${challenge.attribute.note}`;
  }

  return `⚽ WSC CAREER GENERATOR

${challenge.title}
Dificuldade: ${challenge.difficulty.toUpperCase()}

${challenge.description}

Local: ${location}

${teamInfo}

Formação: ${challenge.formation}
Mentalidade: ${challenge.mentality}
Pressão: ${challenge.pressure}

OBJETIVO
${challenge.objective.text}

REGRAS
${challenge.rules.map((rule, index) => `${index + 1}. ${rule.text}`).join("\n")}

Pode envolver Bux: ${challenge.buxRequired ? "Sim" : "Não"}`;
}

async function copyChallenge() {
  if (!currentChallenge) {
    return;
  }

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
  } catch (error) {
    return [];
  }
}

function saveCareers(careers) {
  localStorage.setItem("wscCareers", JSON.stringify(careers));
  updateCareerCount();
}

function saveChallenge() {
  if (!currentChallenge) {
    return;
  }

  const careers = getSavedCareers();

  const alreadySaved = careers.some(item => {
    return item.id === currentChallenge.id;
  });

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

    status.value = career.status || "Não iniciada";

    status.addEventListener("change", () => {
      const updated = getSavedCareers().map(item => {
        return item.id === career.id
          ? { ...item, status: status.value }
          : item;
      });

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
      } catch (error) {
        showToast("Não foi possível copiar.");
      }
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Excluir";

    deleteButton.addEventListener("click", () => {
      if (!confirm("Tem certeza que deseja excluir esta carreira?")) {
        return;
      }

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

  if (!showingGenerator) {
    renderCareers();
  }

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