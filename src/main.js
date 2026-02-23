const modules = [
  {
    id: 'ceviche-nebbia',
    index: 1,
    label: 'Lezione 01',
    title: 'Ceviche 2.0 con Ají Nebbia e agrumi verdi',
    duration: '55 min',
    level: 'Intermedio',
    outcome:
      'Bilanciare acidità, salinità e piccantezza aromatica senza coprire la materia prima.',
    summary:
      'Partiamo dal ceviche classico e lo spingiamo verso note di bergamotto, sedano e peperoncino fresco “nuovo” a bassa cottura enzimatica.',
    heatRange: [28, 52],
    targetHeat: 42,
    tags: ['mare', 'fusion'],
    concepts: [
      'Leche de tigre stratificata (lime + yuzu + fumetto leggero)',
      'Taglio proteico per assorbimento rapido',
      'Timing di marinatura sotto i 6 minuti'
    ],
    mise: [
      'Pesce bianco sodo o cuore di palma',
      'Ají Nebbia fresco',
      'Lime, yuzu, coriandolo, sedano, zenzero',
      'Mais cancha e chips di platano'
    ],
    steps: [
      'Prepara la base acida con sale sciolto prima di aggiungere il peperoncino frullato.',
      'Taglia il pesce in cubi regolari e raffredda tutto per 10 minuti.',
      'Marina per 4-6 minuti, assaggia, poi correggi con micro-dose di grasso (olio di avocado).',
      'Servi con contrasto croccante e nota erbacea finale.'
    ],
    edgeMove:
      'Aggiungi 2 gocce di olio alle foglie di huacatay per allungare il finale aromatico senza alzare il piccante.'
  },
  {
    id: 'causa-cromatica',
    index: 2,
    label: 'Lezione 02',
    title: 'Causa cromatica di tuberi andini e Chili Azul',
    duration: '48 min',
    level: 'Base+',
    outcome:
      'Costruire una causa moderna con livelli di texture e piccantezza progressiva.',
    summary:
      'Purea di patata gialla, mash di oca viola e crema di avocado con peperoncino blu floreale a estrazione dolce.',
    heatRange: [18, 45],
    targetHeat: 33,
    tags: ['veg', 'fusion'],
    concepts: [
      'Gelatinizzazione controllata dei tuberi',
      'Color blocking in impiattamento verticale',
      'Piccantezza in due curve: base + topping'
    ],
    mise: [
      'Patata gialla, oca o patata viola',
      'Lime, olio d\'oliva, sale affumicato',
      'Avocado, yogurt vegetale, erbe amare',
      'Chili Azul essiccato e macinato fine'
    ],
    steps: [
      'Cuoci i tuberi separatamente e schiacciali ancora caldi per mantenere elasticità.',
      'Condisci la base gialla con lime e olio, la base viola con nota erbacea.',
      'Assembla in anello con strati sottili e crema di avocado al centro.',
      'Chiudi con polvere di Chili Azul solo sulla superficie superiore.'
    ],
    edgeMove:
      'Usa una salamoia rapida di cipolla rossa al karkadè per una nota acida colorata e un contrasto visivo deciso.'
  },
  {
    id: 'anticucho-fumo',
    index: 3,
    label: 'Lezione 03',
    title: 'Anticucho vegetale affumicato con Rocoto Prisma',
    duration: '62 min',
    level: 'Intermedio',
    outcome:
      'Gestire marinature profonde e cotture ad alta temperatura su supporti vegetali.',
    summary:
      'Versione plant-forward dell\'anticucho con funghi king oyster, melanzana e glassa piccante-fermentata.',
    heatRange: [40, 72],
    targetHeat: 58,
    tags: ['veg', 'street'],
    concepts: [
      'Marinata umami con miso andino e aceto di canna',
      'Affumicatura flash in coperchio',
      'Glassa in doppio passaggio per lucidità'
    ],
    mise: [
      'King oyster, melanzana, pannocchia baby',
      'Rocoto Prisma fermentato',
      'Miso chiaro, aceto di canna, panela',
      'Semi di zucca tostati e huacatay'
    ],
    steps: [
      'Incidi i vegetali per aumentare superficie di marinata.',
      'Marina 25 minuti, asciuga leggermente e spieda alternando texture.',
      'Griglia forte, poi spennella la glassa e finisci con affumicatura rapida.',
      'Servi con salsa verde fredda per contrasto termico.'
    ],
    edgeMove:
      'Inserisci una polvere di mais tostato e cacao amaro sul bordo del piatto per aumentare la sensazione di fumo senza bruciare il peperoncino.'
  },
  {
    id: 'lomo-shock',
    index: 4,
    label: 'Lezione 04',
    title: 'Lomo saltado “shock termico” con Killa Lime Fire',
    duration: '50 min',
    level: 'Intermedio+',
    outcome:
      'Ottenere wok hei controllato e salsa brillante con piccantezza agrumata.',
    summary:
      'Salto ad alta fiamma con carne o seitan, cipolla e pomodoro, chiusura con peperoncino verde ad alta volatilità aromatica.',
    heatRange: [35, 68],
    targetHeat: 54,
    tags: ['street', 'fusion'],
    concepts: [
      'Mise en place asciutta per saltatura rapida',
      'Deglassatura in due tempi',
      'Timing del peperoncino a fuoco spento'
    ],
    mise: [
      'Manzo a listarelle o seitan pressato',
      'Pomodoro, cipolla rossa, coriandolo',
      'Salsa di soia, aceto, fondo leggero',
      'Killa Lime Fire fresco e scorza di lime'
    ],
    steps: [
      'Scalda il wok finché inizia a fumare e cuoci la proteina in micro-lotti.',
      'Aggiungi cipolla e pomodoro, sfuma e riduci rapidamente.',
      'Fuori dal fuoco incorpora il Killa Lime Fire per preservare gli oli essenziali.',
      'Servi con patate croccanti separate, non immerse nella salsa.'
    ],
    edgeMove:
      'Nebulizza aceto tiepido al coriandolo sull\'impiattamento per dare un colpo aromatico finale al tavolo.'
  },
  {
    id: 'arroz-nocturno',
    index: 5,
    label: 'Lezione 05',
    title: 'Arroz nocturno al nero, mais e Misti Black Pearl',
    duration: '58 min',
    level: 'Avanzato',
    outcome:
      'Creare profondità gustativa con tostature, brodo ridotto e piccantezza scura.',
    summary:
      'Riso mantecato scuro con nero vegetale, choclo tostato e peperoncino perlato dal profilo affumicato-fruttato.',
    heatRange: [30, 64],
    targetHeat: 46,
    tags: ['fusion', 'mare'],
    concepts: [
      'Tostatura dei chicchi per struttura',
      'Mantecatura con grasso leggero e brodo ristretto',
      'Contrasto tra granella dolce e piccantezza scura'
    ],
    mise: [
      'Riso a chicco medio',
      'Brodo vegetale o di crostacei',
      'Nero vegetale, choclo, erbe fresche',
      'Misti Black Pearl in pasta e in scaglie'
    ],
    steps: [
      'Tosta riso e mais separatamente per note differenziate.',
      'Cuoci per assorbimento con aggiunte piccole di brodo ridotto.',
      'Manteca con crema leggera e pasta di peperoncino fuori dal calore diretto.',
      'Chiudi con scaglie di peperoncino e lime bruciato.'
    ],
    edgeMove:
      'Bilancia il finale con un crumble di quinoa al limone per alleggerire la percezione del nero e del fumo.'
  },
  {
    id: 'dessert-cacao',
    index: 6,
    label: 'Lezione 06',
    title: 'Dessert cacao, lucuma e Ají Solar Sacha',
    duration: '44 min',
    level: 'Intermedio',
    outcome:
      'Usare il piccante in dessert senza renderlo aggressivo o lineare.',
    summary:
      'Crema cacao-lucuma, mais caramellato, sale e peperoncino giallo fruttato in infusione a bassa temperatura.',
    heatRange: [8, 34],
    targetHeat: 20,
    tags: ['dessert', 'fusion'],
    concepts: [
      'Infusione del peperoncino nel grasso, non nell\'acqua',
      'Contrasto dolce-salato-amaro',
      'Persistenza corta e aromatica'
    ],
    mise: [
      'Cacao, lucuma, panna o crema vegetale',
      'Mais tostato, panela, sale in fiocchi',
      'Ají Solar Sacha',
      'Scorza d\'arancia e foglie di menta'
    ],
    steps: [
      'Infondi il peperoncino nella crema tiepida per 8 minuti e filtra.',
      'Costruisci la crema cacao-lucuma mantenendo il dolce contenuto.',
      'Aggiungi mais caramellato e sale per il crunch.',
      'Micro-dose di polvere di peperoncino solo sulla superficie di servizio.'
    ],
    edgeMove:
      'Servi con cucchiaio freddo e piatto a temperatura ambiente: il piccante uscirà in ritardo, più elegante.'
  }
];

const peppers = [
  {
    id: 'aji-nebbia',
    name: 'Ají Nebbia',
    heat: 38,
    family: 'Nuova selezione',
    notes: 'Bergamotto, sedano, finale verde pulito.',
    uses: ['mare', 'fusion'],
    caution: 'Perde profumo sopra i 65°C.'
  },
  {
    id: 'chili-azul',
    name: 'Chili Azul',
    heat: 30,
    family: 'Ibrido floreale',
    notes: 'Fiori secchi, mirtillo, acidità tenue.',
    uses: ['veg', 'dessert', 'fusion'],
    caution: 'Dosa in polvere fine per evitare macchie amare.'
  },
  {
    id: 'rocoto-prisma',
    name: 'Rocoto Prisma',
    heat: 68,
    family: 'Rocoto evolutivo',
    notes: 'Frutta rossa, pimento, picco rapido.',
    uses: ['street', 'veg', 'fusion'],
    caution: 'Richiede buffer grasso o crema fredda.'
  },
  {
    id: 'killa-lime-fire',
    name: 'Killa Lime Fire',
    heat: 56,
    family: 'Capsicum agrumato',
    notes: 'Lime kaffir, pepe verde, finale volatile.',
    uses: ['street', 'mare', 'fusion'],
    caution: 'Inserire a fine cottura.'
  },
  {
    id: 'misti-black-pearl',
    name: 'Misti Black Pearl',
    heat: 47,
    family: 'Varietà affumicata',
    notes: 'Prugna, cacao, carbone dolce.',
    uses: ['fusion', 'mare', 'veg'],
    caution: 'Può dominare i fondi delicati.'
  },
  {
    id: 'aji-solar-sacha',
    name: 'Ají Solar Sacha',
    heat: 18,
    family: 'Selezione gialla',
    notes: 'Ananas, miele secco, scorza d’arancia.',
    uses: ['dessert', 'veg', 'fusion'],
    caution: 'Funziona meglio in infusione nel grasso.'
  },
  {
    id: 'aji-amarillo',
    name: 'Ají Amarillo (classico)',
    heat: 34,
    family: 'Tradizionale',
    notes: 'Fruttato pieno, mango verde, media persistenza.',
    uses: ['mare', 'veg', 'street'],
    caution: 'Ottimo benchmark prima delle varietà nuove.'
  }
];

const recipes = [
  {
    id: 'r1',
    title: 'Tiradito di ricciola, leche verde e Ají Nebbia',
    category: 'mare',
    duration: '20 min',
    heat: 41,
    moduleId: 'ceviche-nebbia',
    blurb: 'Taglio sottile, acidità tesa e peperoncino fresco dosato al milligrammo.',
    tags: ['crudo', 'agrumi', 'clean heat']
  },
  {
    id: 'r2',
    title: 'Bao anticucho con glassa Rocoto Prisma',
    category: 'street',
    duration: '35 min',
    heat: 66,
    moduleId: 'anticucho-fumo',
    blurb: 'Street food morbido e affumicato con salsa fredda al coriandolo.',
    tags: ['affumicato', 'fermentato', 'comfort']
  },
  {
    id: 'r3',
    title: 'Causa mini tower con Chili Azul e cipolla al karkadè',
    category: 'veg',
    duration: '28 min',
    heat: 29,
    moduleId: 'causa-cromatica',
    blurb: 'Piattino da aperitivo con colori netti e piccantezza floreale.',
    tags: ['colori', 'tuberi', 'aperitivo']
  },
  {
    id: 'r4',
    title: 'Lomo saltado rapido con Killa Lime Fire',
    category: 'fusion',
    duration: '22 min',
    heat: 57,
    moduleId: 'lomo-shock',
    blurb: 'Wok veloce e finale aromatico agrumato, patate servite croccanti a parte.',
    tags: ['wok', 'citrus heat', 'cena']
  },
  {
    id: 'r5',
    title: 'Arroz negro andino con choclo tostato',
    category: 'mare',
    duration: '40 min',
    heat: 46,
    moduleId: 'arroz-nocturno',
    blurb: 'Riso profondo e scuro con piccantezza morbida da Misti Black Pearl.',
    tags: ['brodo', 'nero', 'umami']
  },
  {
    id: 'r6',
    title: 'Gelato lucuma-cacao con Ají Solar Sacha',
    category: 'dessert',
    duration: '30 min',
    heat: 16,
    moduleId: 'dessert-cacao',
    blurb: 'Dessert fresco con infusione nel grasso e piccantezza elegante, non invasiva.',
    tags: ['dolce', 'infusione', 'dessert']
  },
  {
    id: 'r7',
    title: 'Tacos di quinoa croccante e crema huacatay',
    category: 'veg',
    duration: '26 min',
    heat: 35,
    moduleId: 'causa-cromatica',
    blurb: 'Formato snack con texture secca e crema verde ad alta aromaticità.',
    tags: ['snack', 'quinoa', 'verde']
  },
  {
    id: 'r8',
    title: 'Skewer di gambero e mango con glaze Nebbia-Lime',
    category: 'street',
    duration: '18 min',
    heat: 44,
    moduleId: 'ceviche-nebbia',
    blurb: 'Contrasto dolce-acido con una glassa corta e brillante.',
    tags: ['gambero', 'grill', 'estate']
  }
];

const quizQuestions = [
  {
    prompt: 'Nel ceviche contemporaneo, quando conviene inserire un peperoncino molto aromatico come Ají Nebbia?',
    options: [
      'All’inizio della cottura in padella per fissare il profumo',
      'Nella fase acida, a freddo, prima della marinatura finale',
      'Dopo il servizio, direttamente sul piatto del cliente',
      'Mescolato con ghiaccio per abbassare lo Scoville'
    ],
    correctIndex: 1,
    explanation:
      'Gli aromi volatili si preservano meglio a freddo. Nel corso lo usiamo nella base acida o a fine cottura.'
  },
  {
    prompt: 'Per un Rocoto Prisma molto aggressivo, quale combinazione aiuta a rendere il piccante più leggibile?',
    options: [
      'Solo più sale',
      'Acido + buffer grasso freddo in piccola dose',
      'Zucchero e acqua calda',
      'Cottura prolungata oltre 20 minuti'
    ],
    correctIndex: 1,
    explanation:
      'Acido e grasso dosati correttamente aprono il profilo aromatico e riducono la sensazione di picco bruciante.'
  },
  {
    prompt: 'Nel modulo dessert, perché il peperoncino viene infuso nel grasso?',
    options: [
      'Per renderlo più acido',
      'Per stabilizzare il colore del cacao',
      'Per estrarre aroma e persistenza dolce senza attacco aggressivo',
      'Per eliminare totalmente la capsaicina'
    ],
    correctIndex: 2,
    explanation:
      'L’infusione nel grasso porta profumo e una piccantezza più lenta, ideale nei dessert.'
  }
];

const challengeBanks = {
  base: [
    'ricciola',
    'king oyster',
    'cuore di palma',
    'quinoa croccante',
    'gambero',
    'patata gialla',
    'cacao-lucuma cream'
  ],
  technique: [
    'marinatura lampo',
    'griglia + glassa',
    'infusione nel grasso',
    'tostatura secca',
    'saltatura shock termico',
    'assemblaggio a freddo'
  ],
  texture: [
    'croccante di mais cancha',
    'cipolla in salamoia rapida',
    'crema di avocado',
    'crumble di quinoa',
    'chips di platano',
    'riduzione lucida'
  ],
  plating: [
    'verticale a torre',
    'ciotola bassa con contrasto diagonale',
    'spiedino + salsa laterale',
    'piatto piano con area negativa ampia',
    'mini tasting in tre bocconi'
  ],
  timeLimit: ['15 minuti', '20 minuti', '30 minuti', '40 minuti']
};

const STORAGE_KEY = 'ande-on-the-edge-course:v1';
const CIRCUMFERENCE = 2 * Math.PI * 48;

const elements = {
  app: document.querySelector('[data-app]'),
  moduleList: document.querySelector('[data-module-list]'),
  lessonDetail: document.querySelector('[data-lesson-detail]'),
  progressSummary: document.querySelector('[data-progress-summary]'),
  pepperPicks: document.querySelector('[data-pepper-picks]'),
  heatRange: document.querySelector('[data-heat-range]'),
  heatValue: document.querySelector('[data-heat-value]'),
  heatLabel: document.querySelector('[data-heat-label]'),
  acidRatio: document.querySelector('[data-acid-ratio]'),
  fatBuffer: document.querySelector('[data-fat-buffer]'),
  labNote: document.querySelector('[data-lab-note]'),
  challengeOutput: document.querySelector('[data-challenge-output]'),
  recipeFilter: document.querySelector('[data-recipe-filter]'),
  recipeHeatRange: document.querySelector('[data-recipe-heat-range]'),
  recipeHeatMax: document.querySelector('[data-recipe-heat-max]'),
  recipeGrid: document.querySelector('[data-recipe-grid]'),
  quizArea: document.querySelector('[data-quiz-area]'),
  quizCounter: document.querySelector('[data-quiz-counter]'),
  checklist: document.querySelector('[data-checklist]'),
  resetProgress: document.querySelector('[data-reset-progress]'),
  ringFill: document.querySelector('[data-ring-fill]'),
  progressRing: document.querySelector('[data-progress-ring]'),
  totalModules: document.querySelector('[data-total-modules]'),
  totalRecipes: document.querySelector('[data-total-recipes]'),
  liveHeat: document.querySelector('[data-live-heat]'),
  progressPercent: document.querySelector('[data-progress-percent]')
};

const persisted = loadPersistedState();

const state = {
  activeModuleId: modules.some((module) => module.id === persisted.activeModuleId)
    ? persisted.activeModuleId
    : modules[0]?.id,
  completedModules: new Set(
    Array.isArray(persisted.completedModules)
      ? persisted.completedModules.filter((id) => modules.some((module) => module.id === id))
      : []
  ),
  heatTarget: clampNumber(
    Number.isFinite(persisted.heatTarget) ? persisted.heatTarget : modules[0]?.targetHeat ?? 42,
    0,
    100
  ),
  recipeFilter: typeof persisted.recipeFilter === 'string' ? persisted.recipeFilter : 'all',
  recipeHeatMax: clampNumber(
    Number.isFinite(persisted.recipeHeatMax) ? persisted.recipeHeatMax : 65,
    0,
    100
  ),
  challenge: null,
  quiz: {
    currentIndex: clampNumber(
      Number.isInteger(persisted.quiz?.currentIndex) ? persisted.quiz.currentIndex : 0,
      0,
      quizQuestions.length
    ),
    answers: Array.isArray(persisted.quiz?.answers) ? persisted.quiz.answers.slice(0, quizQuestions.length) : [],
    score: clampNumber(
      Number.isFinite(persisted.quiz?.score) ? persisted.quiz.score : 0,
      0,
      quizQuestions.length
    )
  }
};

init();

function init() {
  if (!elements.app) {
    return;
  }

  syncInputsFromState();
  ensureQuizConsistency();
  state.challenge = generateChallenge();
  bindEvents();
  renderAll();
}

function bindEvents() {
  elements.moduleList?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-module-id]');
    if (!button) {
      return;
    }

    selectModule(button.dataset.moduleId);
  });

  elements.lessonDetail?.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]');
    if (!action) {
      return;
    }

    const { action: actionName } = action.dataset;
    if (actionName === 'toggle-complete') {
      toggleModuleCompletion(state.activeModuleId);
      return;
    }

    if (actionName === 'next-module') {
      moveToNextModule();
      return;
    }

    if (actionName === 'sync-heat') {
      const activeModule = getActiveModule();
      if (!activeModule) {
        return;
      }
      state.heatTarget = activeModule.targetHeat;
      syncInputsFromState();
      persistState();
      renderHeatLab();
      renderHeroMetrics();
    }
  });

  elements.heatRange?.addEventListener('input', (event) => {
    state.heatTarget = clampNumber(Number(event.target.value), 0, 100);
    persistState();
    renderHeatLab();
    renderHeroMetrics();
  });

  elements.recipeFilter?.addEventListener('change', (event) => {
    state.recipeFilter = event.target.value;
    persistState();
    renderRecipes();
  });

  elements.recipeHeatRange?.addEventListener('input', (event) => {
    state.recipeHeatMax = clampNumber(Number(event.target.value), 0, 100);
    persistState();
    renderRecipes();
  });

  document.querySelectorAll('[data-generate-challenge]').forEach((button) => {
    button.addEventListener('click', () => {
      state.challenge = generateChallenge();
      renderChallenge();
    });
  });

  document.querySelectorAll('[data-scroll-to]').forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-scroll-to');
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  elements.quizArea?.addEventListener('submit', (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || !form.matches('[data-quiz-form]')) {
      return;
    }

    event.preventDefault();
    handleQuizSubmit(form);
  });

  elements.quizArea?.addEventListener('click', (event) => {
    const action = event.target.closest('[data-quiz-action]');
    if (!action) {
      return;
    }

    const actionName = action.getAttribute('data-quiz-action');
    if (actionName === 'next') {
      goToNextQuizQuestion();
      return;
    }

    if (actionName === 'reset') {
      resetQuiz();
    }
  });

  elements.checklist?.addEventListener('change', (event) => {
    const checkbox = event.target.closest('[data-toggle-module]');
    if (!(checkbox instanceof HTMLInputElement)) {
      return;
    }

    const moduleId = checkbox.dataset.toggleModule;
    if (!moduleId) {
      return;
    }

    setModuleCompletion(moduleId, checkbox.checked);
  });

  elements.resetProgress?.addEventListener('click', () => {
    state.completedModules.clear();
    persistState();
    renderModuleList();
    renderLessonDetail();
    renderProgress();
    renderHeroMetrics();
  });
}

function renderAll() {
  renderModuleList();
  renderLessonDetail();
  renderHeatLab();
  renderChallenge();
  renderRecipes();
  renderQuiz();
  renderProgress();
  renderHeroMetrics();
}

function renderModuleList() {
  if (!elements.moduleList) {
    return;
  }

  elements.moduleList.innerHTML = modules
    .map((module) => {
      const isActive = module.id === state.activeModuleId;
      const isComplete = state.completedModules.has(module.id);

      return `
        <button
          type="button"
          class="module-item${isActive ? ' is-active' : ''}${isComplete ? ' is-complete' : ''}"
          data-module-id="${module.id}"
          aria-pressed="${isActive ? 'true' : 'false'}"
        >
          <div class="module-topline">
            <span>${module.label}</span>
            <span class="module-pill${isComplete ? ' is-done' : ''}">${isComplete ? 'Completato' : 'In corso'}</span>
          </div>
          <p class="module-title">${module.title}</p>
          <p class="module-meta">${module.duration} · ${module.level} · heat ${module.heatRange[0]}-${module.heatRange[1]}</p>
        </button>
      `;
    })
    .join('');
}

function renderLessonDetail() {
  const module = getActiveModule();
  if (!elements.lessonDetail || !module) {
    return;
  }

  const isComplete = state.completedModules.has(module.id);
  const heatWidth = Math.max(module.heatRange[1] - module.heatRange[0], 4);

  elements.lessonDetail.innerHTML = `
    <header class="lesson-header">
      <p class="lesson-tagline">
        <span class="chip">${module.label}</span>
        <span class="chip">${module.duration}</span>
        <span class="chip">${module.level}</span>
      </p>
      <h2 class="lesson-title">${module.title}</h2>
      <p class="lesson-outcome"><strong>Obiettivo:</strong> ${module.outcome}</p>
      <p class="lesson-summary">${module.summary}</p>
      <div class="lesson-actions">
        <button type="button" class="btn btn-primary" data-action="toggle-complete">
          ${isComplete ? 'Segna come da ripassare' : 'Segna modulo completato'}
        </button>
        <button type="button" class="btn btn-secondary" data-action="sync-heat">
          Usa target heat del modulo (${module.targetHeat})
        </button>
        <button type="button" class="btn btn-secondary" data-action="next-module">
          Modulo successivo
        </button>
      </div>
    </header>

    <div class="lesson-layout">
      <div class="card-stack">
        <section class="info-card">
          <h3>Concept</h3>
          <ul>
            ${module.concepts.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </section>
        <section class="info-card">
          <h3>Sequenza pratica</h3>
          <ol>
            ${module.steps.map((item) => `<li>${item}</li>`).join('')}
          </ol>
          <p class="edge-move"><strong>Edge move:</strong> ${module.edgeMove}</p>
        </section>
      </div>

      <div class="card-stack">
        <section class="info-card">
          <h3>Mise en place</h3>
          <ul>
            ${module.mise.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </section>
        <section class="info-card">
          <h3>Finestra heat consigliata</h3>
          <p class="lesson-summary">Lavora tra <strong>${module.heatRange[0]}</strong> e <strong>${module.heatRange[1]}</strong> per mantenere leggibile il profilo aromatico del modulo.</p>
          <div class="module-heat-bar" aria-hidden="true">
            <div class="module-heat-fill" style="left:${module.heatRange[0]}%; width:${heatWidth}%;"></div>
          </div>
        </section>
      </div>
    </div>
  `;
}

function renderHeatLab() {
  if (!elements.heatRange) {
    return;
  }

  const activeModule = getActiveModule();
  const target = clampNumber(state.heatTarget, 0, 100);
  const label = getHeatLabel(target);
  const acidMl = Math.round(8 + target * 0.22 + (activeModule ? activeModule.targetHeat * 0.03 : 0));
  const fatGrams = Math.max(3, Math.round(3 + target * 0.11));
  const recommendations = getPepperRecommendations(target, activeModule);

  elements.heatRange.value = String(target);
  if (elements.heatValue) {
    elements.heatValue.textContent = String(target);
  }
  if (elements.heatLabel) {
    elements.heatLabel.textContent = label;
  }
  if (elements.acidRatio) {
    elements.acidRatio.textContent = `${acidMl} ml lime / porzione`;
  }
  if (elements.fatBuffer) {
    elements.fatBuffer.textContent = `${fatGrams} g crema`;
  }

  if (elements.pepperPicks) {
    elements.pepperPicks.innerHTML = recommendations
      .map(
        (pepper) => `
          <article class="pepper-card">
            <span class="pepper-pill">heat ${pepper.heat}</span>
            <p class="pepper-name">${pepper.name}</p>
            <p class="pepper-meta">${pepper.family}</p>
            <p class="pepper-notes">${pepper.notes}</p>
            <p class="pepper-meta"><strong>Attenzione:</strong> ${pepper.caution}</p>
          </article>
        `
      )
      .join('');
  }

  if (elements.labNote) {
    elements.labNote.textContent = buildLabNote({ target, label, activeModule, recommendations });
  }
}

function renderChallenge() {
  if (!elements.challengeOutput) {
    return;
  }

  const challenge = state.challenge ?? generateChallenge();
  state.challenge = challenge;

  elements.challengeOutput.innerHTML = `
    <h3>${challenge.title}</h3>
    <p>${challenge.description}</p>
    <div class="challenge-tags">
      <span class="chip">Base: ${challenge.base}</span>
      <span class="chip">Tecnica: ${challenge.technique}</span>
      <span class="chip">Texture: ${challenge.texture}</span>
      <span class="chip">Peperoncino: ${challenge.pepper.name}</span>
      <span class="chip">Tempo: ${challenge.timeLimit}</span>
      <span class="chip">Impiattamento: ${challenge.plating}</span>
    </div>
  `;
}

function renderRecipes() {
  if (!elements.recipeGrid) {
    return;
  }

  const filtered = recipes.filter((recipe) => {
    const categoryMatch = state.recipeFilter === 'all' || recipe.category === state.recipeFilter;
    const heatMatch = recipe.heat <= state.recipeHeatMax;
    return categoryMatch && heatMatch;
  });

  if (elements.recipeHeatMax) {
    elements.recipeHeatMax.textContent = String(state.recipeHeatMax);
  }
  if (elements.recipeHeatRange) {
    elements.recipeHeatRange.value = String(state.recipeHeatMax);
  }
  if (elements.recipeFilter) {
    elements.recipeFilter.value = state.recipeFilter;
  }

  if (filtered.length === 0) {
    elements.recipeGrid.innerHTML =
      '<div class="empty-state">Nessuna ricetta con questi filtri. Alza l\'heat max o cambia categoria.</div>';
    return;
  }

  elements.recipeGrid.innerHTML = filtered
    .map((recipe) => {
      const module = modules.find((item) => item.id === recipe.moduleId);
      const heatLabel = getHeatLabel(recipe.heat);
      return `
        <article class="recipe-card">
          <div class="recipe-meta">
            <span class="chip">${capitalize(recipe.category)}</span>
            <span class="chip chip-quiet">${recipe.duration}</span>
            <span class="chip chip-quiet">${module ? module.label : 'Demo'}</span>
          </div>
          <h3>${recipe.title}</h3>
          <p>${recipe.blurb}</p>
          <div class="recipe-heat" aria-label="Intensità piccantezza ${recipe.heat} su 100">
            <span class="module-meta">Heat ${recipe.heat}/100 · ${heatLabel}</span>
            <div class="recipe-heat-track" aria-hidden="true">
              <div class="recipe-heat-fill" style="width: ${recipe.heat}%;"></div>
            </div>
          </div>
          <p class="module-meta">${recipe.tags.join(' · ')}</p>
        </article>
      `;
    })
    .join('');
}

function renderQuiz() {
  if (!elements.quizArea || !elements.quizCounter) {
    return;
  }

  const { currentIndex, answers, score } = state.quiz;
  const isFinished = currentIndex >= quizQuestions.length;

  if (isFinished) {
    elements.quizCounter.textContent = `Fine · ${quizQuestions.length}/${quizQuestions.length}`;
    elements.quizArea.innerHTML = `
      <div class="quiz-card">
        <h3>Checkpoint completato</h3>
        <p>Hai ottenuto <strong>${score}/${quizQuestions.length}</strong>. ${score === quizQuestions.length ? 'Ottimo controllo tecnico.' : 'Rivedi i moduli su timing e bilanciamento prima del prossimo servizio.'}</p>
        <div class="quiz-actions">
          <button type="button" class="btn btn-primary" data-quiz-action="reset">Ricomincia quiz</button>
        </div>
      </div>
    `;
    return;
  }

  const question = quizQuestions[currentIndex];
  const existingAnswer = answers[currentIndex];
  const hasAnswered = Number.isInteger(existingAnswer?.selectedIndex);
  const isCorrect = hasAnswered && existingAnswer.selectedIndex === question.correctIndex;

  elements.quizCounter.textContent = `${currentIndex + 1}/${quizQuestions.length}`;

  elements.quizArea.innerHTML = `
    <div class="quiz-card">
      <p class="section-kicker">Domanda ${currentIndex + 1}</p>
      <h3>${question.prompt}</h3>
      <form data-quiz-form>
        <fieldset class="quiz-options" ${hasAnswered ? 'disabled' : ''}>
          <legend class="visually-hidden">Opzioni risposta</legend>
          ${question.options
            .map(
              (option, optionIndex) => `
                <label class="quiz-option">
                  <input
                    type="radio"
                    name="quiz-option"
                    value="${optionIndex}"
                    ${existingAnswer?.selectedIndex === optionIndex ? 'checked' : ''}
                  />
                  <span>${option}</span>
                </label>
              `
            )
            .join('')}
        </fieldset>
        <div class="quiz-actions">
          ${hasAnswered ? '' : '<button type="submit" class="btn btn-primary">Verifica risposta</button>'}
          ${hasAnswered ? '<button type="button" class="btn btn-secondary" data-quiz-action="next">Prossima domanda</button>' : ''}
        </div>
      </form>
      ${hasAnswered ? renderQuizFeedbackMarkup(isCorrect, question.explanation) : ''}
    </div>
  `;
}

function renderQuizFeedbackMarkup(isCorrect, explanation) {
  return `
    <div class="quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}" role="status" aria-live="polite">
      <p><strong>${isCorrect ? 'Corretta.' : 'Non corretta.'}</strong> ${explanation}</p>
    </div>
  `;
}

function renderProgress() {
  const completedCount = state.completedModules.size;
  const total = modules.length;
  const percent = total ? Math.round((completedCount / total) * 100) : 0;

  if (elements.progressSummary) {
    elements.progressSummary.textContent = `${completedCount}/${total} completati`;
  }
  if (elements.progressRing) {
    elements.progressRing.textContent = `${percent}%`;
  }
  if (elements.ringFill) {
    elements.ringFill.style.strokeDasharray = `${CIRCUMFERENCE}`;
    elements.ringFill.style.strokeDashoffset = `${CIRCUMFERENCE * (1 - percent / 100)}`;
  }
  if (elements.checklist) {
    elements.checklist.innerHTML = modules
      .map((module) => {
        const checked = state.completedModules.has(module.id);
        return `
          <label class="checklist-item${checked ? ' is-checked' : ''}">
            <input type="checkbox" data-toggle-module="${module.id}" ${checked ? 'checked' : ''} />
            <span>${module.label} · ${module.title}</span>
          </label>
        `;
      })
      .join('');
  }
}

function renderHeroMetrics() {
  const completedCount = state.completedModules.size;
  const total = modules.length;
  const percent = total ? Math.round((completedCount / total) * 100) : 0;
  const activeModule = getActiveModule();

  if (elements.totalModules) {
    elements.totalModules.textContent = String(modules.length);
  }
  if (elements.totalRecipes) {
    elements.totalRecipes.textContent = String(recipes.length);
  }
  if (elements.liveHeat) {
    elements.liveHeat.textContent = `${state.heatTarget}/100`;
  }
  if (elements.progressPercent) {
    elements.progressPercent.textContent = `${percent}%`;
  }
}

function selectModule(moduleId) {
  if (!modules.some((module) => module.id === moduleId)) {
    return;
  }

  state.activeModuleId = moduleId;
  const activeModule = getActiveModule();
  if (activeModule && !Number.isFinite(state.heatTarget)) {
    state.heatTarget = activeModule.targetHeat;
  }

  persistState();
  renderModuleList();
  renderLessonDetail();
  renderHeatLab();
  renderHeroMetrics();
}

function moveToNextModule() {
  const currentIndex = modules.findIndex((module) => module.id === state.activeModuleId);
  if (currentIndex < 0) {
    return;
  }

  const nextIndex = (currentIndex + 1) % modules.length;
  selectModule(modules[nextIndex].id);
}

function toggleModuleCompletion(moduleId) {
  if (!moduleId) {
    return;
  }

  if (state.completedModules.has(moduleId)) {
    state.completedModules.delete(moduleId);
  } else {
    state.completedModules.add(moduleId);
  }

  persistState();
  renderModuleList();
  renderLessonDetail();
  renderProgress();
  renderHeroMetrics();
}

function setModuleCompletion(moduleId, checked) {
  if (!modules.some((module) => module.id === moduleId)) {
    return;
  }

  if (checked) {
    state.completedModules.add(moduleId);
  } else {
    state.completedModules.delete(moduleId);
  }

  persistState();
  renderModuleList();
  renderLessonDetail();
  renderProgress();
  renderHeroMetrics();
}

function getActiveModule() {
  return modules.find((module) => module.id === state.activeModuleId) ?? modules[0] ?? null;
}

function getPepperRecommendations(target, activeModule) {
  return [...peppers]
    .map((pepper) => {
      let score = Math.abs(pepper.heat - target);
      if (activeModule && activeModule.tags.some((tag) => pepper.uses.includes(tag))) {
        score -= 12;
      }
      if (activeModule && target >= activeModule.heatRange[0] && target <= activeModule.heatRange[1]) {
        score -= 4;
      }
      return { ...pepper, _matchScore: score };
    })
    .sort((a, b) => a._matchScore - b._matchScore)
    .slice(0, 3);
}

function buildLabNote({ target, label, activeModule, recommendations }) {
  if (!activeModule) {
    return 'Seleziona un modulo per ricevere suggerimenti più precisi.';
  }

  const [minHeat, maxHeat] = activeModule.heatRange;
  const primary = recommendations[0];
  const position =
    target < minHeat
      ? 'sotto'
      : target > maxHeat
        ? 'sopra'
        : 'dentro';

  if (position === 'dentro') {
    return `Target ${label} dentro la finestra del modulo (${minHeat}-${maxHeat}). ${primary.name} è una scelta coerente: ${primary.notes}`;
  }

  if (position === 'sotto') {
    return `Sei sotto la finestra del modulo ${activeModule.label}. Mantieni ${primary.name} ma alza leggermente l\'acidità per non spegnere il profilo aromatico.`;
  }

  return `Sei sopra la finestra del modulo ${activeModule.label}. Riduci la dose o aggiungi buffer grasso freddo: ${primary.caution}`;
}

function getHeatLabel(value) {
  if (value <= 20) return 'Gentile';
  if (value <= 40) return 'Equilibrato';
  if (value <= 60) return 'Audace';
  if (value <= 80) return 'On the edge';
  return 'Estremo';
}

function generateChallenge() {
  const activeModule = getActiveModule() ?? modules[0];
  const pepper = sample(
    peppers.filter((item) => activeModule?.tags.some((tag) => item.uses.includes(tag))) || peppers
  );
  const base = sample(challengeBanks.base);
  const technique = sample(challengeBanks.technique);
  const texture = sample(challengeBanks.texture);
  const plating = sample(challengeBanks.plating);
  const timeLimit = sample(challengeBanks.timeLimit);

  const title = `${activeModule?.label ?? 'Lab'} · ${capitalize(base)} in modalità ${technique}`;
  const description = `Crea un piatto ispirato al modulo "${activeModule?.title ?? 'Corso'}" usando ${base} come ingrediente dominante. Integra ${pepper.name} in modo leggibile e chiudi con ${texture}.`;

  return {
    title,
    description,
    pepper,
    base,
    technique,
    texture,
    plating,
    timeLimit
  };
}

function handleQuizSubmit(form) {
  const currentIndex = state.quiz.currentIndex;
  if (currentIndex >= quizQuestions.length) {
    return;
  }

  if (state.quiz.answers[currentIndex]) {
    renderQuiz();
    return;
  }

  const formData = new FormData(form);
  const rawValue = formData.get('quiz-option');
  if (rawValue === null) {
    injectQuizTransientMessage('Seleziona una risposta prima di verificare.');
    return;
  }

  const selectedIndex = Number(rawValue);
  const question = quizQuestions[currentIndex];
  const isCorrect = selectedIndex === question.correctIndex;

  state.quiz.answers[currentIndex] = { selectedIndex };
  if (isCorrect) {
    state.quiz.score += 1;
  }

  persistState();
  renderQuiz();
}

function injectQuizTransientMessage(message) {
  if (!elements.quizArea) {
    return;
  }

  const holder = elements.quizArea.querySelector('.quiz-actions');
  if (!holder) {
    return;
  }

  const note = document.createElement('p');
  note.className = 'module-meta';
  note.textContent = message;
  holder.append(note);
  setTimeout(() => note.remove(), 1600);
}

function goToNextQuizQuestion() {
  state.quiz.currentIndex = Math.min(state.quiz.currentIndex + 1, quizQuestions.length);
  persistState();
  renderQuiz();
}

function resetQuiz() {
  state.quiz = {
    currentIndex: 0,
    answers: [],
    score: 0
  };
  persistState();
  renderQuiz();
}

function ensureQuizConsistency() {
  state.quiz.answers = state.quiz.answers.filter((entry) => entry && Number.isInteger(entry.selectedIndex));
  state.quiz.score = state.quiz.answers.reduce((score, answer, index) => {
    const question = quizQuestions[index];
    if (!question) {
      return score;
    }
    return score + (answer.selectedIndex === question.correctIndex ? 1 : 0);
  }, 0);

  if (state.quiz.currentIndex > quizQuestions.length) {
    state.quiz.currentIndex = quizQuestions.length;
  }

  if (state.quiz.currentIndex < state.quiz.answers.length) {
    state.quiz.currentIndex = state.quiz.answers.length;
  }
}

function syncInputsFromState() {
  if (elements.heatRange) {
    elements.heatRange.value = String(state.heatTarget);
  }
  if (elements.recipeFilter) {
    elements.recipeFilter.value = state.recipeFilter;
  }
  if (elements.recipeHeatRange) {
    elements.recipeHeatRange.value = String(state.recipeHeatMax);
  }
}

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function persistState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        activeModuleId: state.activeModuleId,
        completedModules: [...state.completedModules],
        heatTarget: state.heatTarget,
        recipeFilter: state.recipeFilter,
        recipeHeatMax: state.recipeHeatMax,
        quiz: state.quiz
      })
    );
  } catch {
    // Ignore storage errors (private mode, quota, etc.)
  }
}

function sample(list) {
  if (!Array.isArray(list) || list.length === 0) {
    return null;
  }
  return list[Math.floor(Math.random() * list.length)];
}

function clampNumber(value, min, max) {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(max, Math.max(min, Math.round(value)));
}

function capitalize(value) {
  if (typeof value !== 'string' || value.length === 0) {
    return '';
  }
  return value.charAt(0).toUpperCase() + value.slice(1);
}
