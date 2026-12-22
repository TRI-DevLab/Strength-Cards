/* ===================================================================== */
/* !--APPLICATION LOGIC(MODULAR, EXPLICIT FUNCTION DECLARATIONS)-- */
/* ===================================================================== */

/**
 * 1. DATA MODEL: 16 Strengths across 4 Color-Coded Categories
 * Every card strictly defines the 4 required assignment elements:
 * - name (Strength Name)
 * - explanation (Short Explanation)
 * - example (Real-World Example)
 * - prompt (Evidence Prompt)
 */
    const CATEGORIES = {
    analytical: {
        id: 'analytical',
        label: 'Analytical & Problem-Solving',
        shortLabel: 'Analytical',
        badgeBg: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800',
        accentBar: 'bg-sky-500',
        printBorder: '#0284c7',
        printTagBg: '#e0f2fe',
        printTagText: '#0369a1'
    },
    execution: {
        id: 'execution',
        label: 'Execution & Craft',
        shortLabel: 'Execution',
        badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800',
        accentBar: 'bg-emerald-500',
        printBorder: '#059669',
        printTagBg: '#d1fae5',
        printTagText: '#047857'
    },
    communication: {
        id: 'communication',
        label: 'Communication & Leadership',
        shortLabel: 'Communication',
        badgeBg: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800',
        accentBar: 'bg-amber-500',
        printBorder: '#d97706',
        printTagBg: '#fef3c7',
        printTagText: '#b45309'
    },
    creative: {
        id: 'creative',
        label: 'Creative & Exploratory',
        shortLabel: 'Creative',
        badgeBg: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/70 dark:text-violet-300 dark:border-violet-800',
        accentBar: 'bg-violet-500',
        printBorder: '#7c3aed',
        printTagBg: '#ede9fe',
        printTagText: '#6d28d9'
    }
};

const STRENGTH_CARDS = [
    // --- ANALYTICAL & PROBLEM-SOLVING (4) ---
    {
        id: 1,
        category: 'analytical',
        name: 'Diagnostic Patience',
        explanation: 'Staying methodical and calm while tracing the root cause of a stubborn problem instead of guessing or rushing.',
        example: 'Testing each cable, power rail, or line of code one step at a time until a hidden fault is isolated rather than rebuilding from scratch.',
        prompt: 'When did something you were building or fixing fail, and how did you systematically trace the exact cause?'
    },
    {
        id: 2,
        category: 'analytical',
        name: 'Algorithmic Thinking',
        explanation: 'Breaking a complex, overwhelming goal into a clear sequence of repeatable steps and logical rules.',
        example: 'Turning a chaotic event setup into a step-by-step checklist where each task triggers the next without bottlenecks.',
        prompt: 'Describe a messy task you turned into a clear step-by-step process that anyone else could follow.'
    },
    {
        id: 3,
        category: 'analytical',
        name: 'Observation',
        explanation: 'Noticing subtle patterns, early warning signs, or small details that most people walk right past.',
        example: 'Spotting a slight audio hum during a soundcheck or noticing a quiet team member hesitating before an error occurs.',
        prompt: 'Tell the story of a time you noticed a small detail early that prevented a much bigger problem later.'
    },
    {
        id: 4,
        category: 'analytical',
        name: 'Resourcefulness',
        explanation: 'Finding practical, effective ways to solve a problem using only the limited tools, budget, or time available.',
        example: 'Rigging a stable camera mount or lighting diffuser out of everyday hardware when specialized gear was unavailable.',
        prompt: 'When did you achieve a strong result despite missing the ideal tools, budget, or time?'
    },

    // --- EXECUTION & CRAFT (4) ---
    {
        id: 5,
        category: 'execution',
        name: 'Initiative',
        explanation: 'Spotting what needs to be done and taking responsible action without waiting to be asked or micromanaged.',
        example: 'Noticing that a group project lacked a shared schedule, drafting one immediately, and aligning everyone’s deadlines.',
        prompt: 'What is a specific situation where you stepped up to fix a gap before anyone assigned it to you?'
    },
    {
        id: 6,
        category: 'execution',
        name: 'Persistence',
        explanation: 'Maintaining steady effort and adjusting your approach after setbacks until a difficult task is genuinely finished.',
        example: 'Re-shooting a scene or refactoring a stubborn feature across multiple attempts until the output met your standard.',
        prompt: 'Describe a project that took far longer or harder work than expected—what kept you moving forward?'
    },
    {
        id: 7,
        category: 'execution',
        name: 'Precision',
        explanation: 'Caring deeply about accuracy, clean finishing, and getting the small structural details right the first time.',
        example: 'Double-checking measurements, audio levels, or exported file formatting before submission so zero avoidable errors slip through.',
        prompt: 'Where in your work or daily life do you refuse to cut corners, and what difference did that care make?'
    },
    {
        id: 8,
        category: 'execution',
        name: 'Systems Thinking',
        explanation: 'Understanding how individual parts affect the whole so fixing one piece does not break another.',
        example: 'Balancing battery load, heat dissipation, and weight distribution together when assembling a portable hardware rig.',
        prompt: 'Give an example of when you solved a problem by looking at how two or more parts interacted together.'
    },

    // --- COMMUNICATION & LEADERSHIP (4) ---
    {
        id: 9,
        category: 'communication',
        name: 'Active Listening',
        explanation: 'Giving full attention to understand what someone truly means—including what they are hesitant to say—before responding.',
        example: 'Summarizing a teammate’s concern accurately during a heated discussion so they feel heard and the real issue gets solved.',
        prompt: 'Recall a conversation where listening carefully changed how you understood a person or solved their problem.'
    },
    {
        id: 10,
        category: 'communication',
        name: 'Calm Under Pressure',
        explanation: 'Keeping your voice steady, thinking clearly, and anchoring others when deadlines tighten or plans suddenly break.',
        example: 'Quietly rerouting cues backstage when a microphone cuts out mid-performance so the audience never notices the glitch.',
        prompt: 'Describe a high-stress moment where staying calm helped you—or the people around you—recover quickly.'
    },
    {
        id: 11,
        category: 'communication',
        name: 'Constructive Candor',
        explanation: 'Delivering honest, specific feedback with respect so people can improve without feeling attacked.',
        example: 'Pointing out a weak argument in a debate rehearsal while offering a concrete structural fix to strengthen it.',
        prompt: 'When did you give someone honest feedback that was tough to say, and how did you frame it constructively?'
    },
    {
        id: 12,
        category: 'communication',
        name: 'Accountability',
        explanation: 'Owning your commitments and mistakes openly, focusing immediately on repair rather than excuses.',
        example: 'Admitting a missed detail in a shared timeline early, explaining the impact clearly, and delivering the fix ahead of schedule.',
        prompt: 'Tell about a time you made a mistake and earned trust by how you owned and corrected it.'
    },

    // --- CREATIVE & EXPLORATORY (4) ---
    {
        id: 13,
        category: 'creative',
        name: 'Curiosity',
        explanation: 'Asking genuine "how" and "why" questions to explore unfamiliar subjects beyond surface-level instructions.',
        example: 'Opening up a broken device or inspecting source code just to understand how its internal mechanism works.',
        prompt: 'What is something you taught yourself simply because you wanted to understand how it really worked?'
    },
    {
        id: 14,
        category: 'creative',
        name: 'Lateral Thinking',
        explanation: 'Approaching a blocked problem from an unexpected angle when the obvious route hits a dead end.',
        example: 'Using sound design instead of expensive visual effects to imply off-screen action in a low-budget short film.',
        prompt: 'Share a time you solved a problem using an unconventional idea that others had not considered.'
    },
    {
        id: 15,
        category: 'creative',
        name: 'Synthesis',
        explanation: 'Combining ideas, tools, or skills from two different fields to build something uniquely useful.',
        example: 'Applying stage-directing pacing principles to structure a technical tutorial or interactive web experience.',
        prompt: 'How have you combined two completely different interests or skills to produce better work?'
    },
    {
        id: 16,
        category: 'creative',
        name: 'Adaptability',
        explanation: 'Adjusting quickly and productively when rules, environments, or resources shift unexpectedly.',
        example: 'Reworking an outdoor shoot into an intimate indoor portrait session within ten minutes when sudden rain hit.',
        prompt: 'Describe a time when your original plan fell apart and you pivoted into a new approach that still succeeded.'
    }
];

/**
 * Application State (Persisted to localStorage for seamless prototype testing)
 */
const STORAGE_KEYS = {
    theme: 'gap_strengths_theme',
    reflections: 'gap_strengths_reflections_v1',
    testLogs: 'gap_strengths_test_logs_v1'
};

let appState = {
    activeCategory: 'all',
    workspaceMode: 'interactive',
    focusCardIndex: 0,
    isFocusFlipped: false,
    reflections: loadJsonStorage(STORAGE_KEYS.reflections, {}),
    testLogs: loadJsonStorage(STORAGE_KEYS.testLogs, [])
};

/**
 * Safe Storage Helpers
 */
function loadJsonStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
        return fallback;
    }
}

function saveJsonStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        // Ignore storage quota errors in restricted sandboxes
    }
}

/**
 * Toast Feedback Helper
 */
let toastTimer = null;
function showToast(message) {
    const banner = document.getElementById('toast-banner');
    const label = document.getElementById('toast-message');
    label.textContent = message;
    banner.classList.remove('opacity-0', 'translate-y-3');
    banner.classList.add('opacity-100', 'translate-y-0');

    if (toastTimer) {
        clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function hideToast() {
        banner.classList.remove('opacity-100', 'translate-y-0');
        banner.classList.add('opacity-0', 'translate-y-3');
    }, 2800);
}

/**
 * Theme Management
 */
function initializeTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldUseDark = savedTheme ? savedTheme === 'dark' : prefersDark;

    if (shouldUseDark) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
}

function toggleColorTheme() {
    const htmlEl = document.documentElement;
    const isDark = htmlEl.classList.toggle('dark');
    localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
}

/**
 * Workspace Mode Switching (Interactive Deck vs. Print Layout)
 */
function switchWorkspaceMode(mode) {
    appState.workspaceMode = mode;
    const interactiveEl = document.getElementById('interactive-workspace');
    const printEl = document.getElementById('print-workspace');
    const btnInteractive = document.getElementById('btn-mode-interactive');
    const btnPrint = document.getElementById('btn-mode-print');

    const activeClasses = ['bg-white', 'dark:bg-slate-900', 'text-slate-900', 'dark:text-white', 'shadow-sm'];
    const inactiveClasses = ['text-slate-600', 'dark:text-slate-300'];

    if (mode === 'print') {
        interactiveEl.classList.add('hidden');
        printEl.classList.remove('hidden');

        btnPrint.classList.add(...activeClasses);
        btnPrint.classList.remove(...inactiveClasses);
        btnInteractive.classList.remove(...activeClasses);
        btnInteractive.classList.add(...inactiveClasses);
    } else {
        printEl.classList.add('hidden');
        interactiveEl.classList.remove('hidden');

        btnInteractive.classList.add(...activeClasses);
        btnInteractive.classList.remove(...inactiveClasses);
        btnPrint.classList.remove(...activeClasses);
        btnPrint.classList.add(...inactiveClasses);
    }
}

/**
 * Category Filter Tabs Rendering
 */
function renderCategoryTabs() {
    const container = document.getElementById('category-tabs');
    const tabOptions = [
        { id: 'all', label: 'All 16 Cards' },
        { id: 'analytical', label: 'Analytical (4)' },
        { id: 'execution', label: 'Execution (4)' },
        { id: 'communication', label: 'Communication (4)' },
        { id: 'creative', label: 'Creative (4)' }
    ];

    container.innerHTML = '';

    tabOptions.forEach(function buildTab(tab) {
        const isSelected = appState.activeCategory === tab.id;
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = tab.label;
        button.className = isSelected
            ? 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs transition'
            : 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition';

        button.addEventListener('click', function onTabClick() {
            appState.activeCategory = tab.id;
            renderCategoryTabs();
            renderCardsGrid();
        });

        container.appendChild(button);
    });
}

/**
 * Render Interactive 16-Card Grid
 */
function renderCardsGrid() {
    const grid = document.getElementById('cards-grid');
    const filteredCards = appState.activeCategory === 'all'
        ? STRENGTH_CARDS
        : STRENGTH_CARDS.filter(function filterByCat(card) {
            return card.category === appState.activeCategory;
        });

    grid.innerHTML = '';

    filteredCards.forEach(function buildGridCard(card) {
        const cat = CATEGORIES[card.category];
        const hasNote = Boolean(appState.reflections[card.id] && appState.reflections[card.id].trim());
        const cardIndex = STRENGTH_CARDS.findIndex(function findIdx(item) {
            return item.id === card.id;
        });

        const article = document.createElement('article');
        article.className = 'group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden cursor-pointer';
        article.setAttribute('tabindex', '0');
        article.setAttribute('role', 'button');
        article.setAttribute('aria-label', 'Inspect card: ' + card.name);

        article.innerHTML = `
          <div>
            <!-- Top Category Color Strip -->
            <div class="h-1.5 w-full ${cat.accentBar}"></div>

            <div class="p-5">
              <!-- Card Header Metadata -->
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${cat.badgeBg}">
                  ${cat.shortLabel}
                </span>
                <span class="font-mono text-xs text-slate-400 dark:text-slate-500">
                  #${String(card.id).padStart(2, '0')}
                </span>
              </div>

              <!-- Element 1: Strength Name -->
              <h3 class="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                ${card.name}
              </h3>

              <!-- Element 2: Short Explanation -->
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                ${card.explanation}
              </p>

              <!-- Element 3: Real-World Example -->
              <div class="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <span class="block text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                  Real-World Example
                </span>
                <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  ${card.example}
                </p>
              </div>
            </div>
          </div>

          <!-- Element 4: Evidence Prompt Footer -->
          <div class="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-100 dark:border-slate-800">
            <div class="flex items-center justify-between mb-1">
              <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Evidence Prompt
              </span>
              ${hasNote ? '<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300">Note Saved</span>' : ''}
            </div>
            <p class="text-xs font-medium text-slate-800 dark:text-slate-200 italic">
              "${card.prompt}"
            </p>
          </div>
        `;

        function handleOpenCard() {
            openFocusCardAt(cardIndex, false);
        }

        article.addEventListener('click', handleOpenCard);
        article.addEventListener('keydown', function onKey(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenCard();
            }
        });

        grid.appendChild(article);
    });
}

/**
 * Focus Stage & 3D Card Flip Logic
 */
function openRandomDrawModal() {
    const randomIndex = Math.floor(Math.random() * STRENGTH_CARDS.length);
    openFocusCardAt(randomIndex, false);
}

function openFocusCardAt(index, startFlipped) {
    appState.focusCardIndex = (index + STRENGTH_CARDS.length) % STRENGTH_CARDS.length;
    appState.isFocusFlipped = Boolean(startFlipped);

    renderFocusCardFaces();

    const modal = document.getElementById('draw-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeRandomDrawModal() {
    const modal = document.getElementById('draw-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    renderCardsGrid();
}

function toggleFocusCardFlip() {
    appState.isFocusFlipped = !appState.isFocusFlipped;
    const inner = document.getElementById('focus-flip-inner');
    if (appState.isFocusFlipped) {
        inner.classList.add('is-flipped');
    } else {
        inner.classList.remove('is-flipped');
    }
}

function stepFocusCard(delta) {
    openFocusCardAt(appState.focusCardIndex + delta, false);
}

function drawNextRandomCard() {
    if (STRENGTH_CARDS.length <= 1) return;
    let nextIndex = appState.focusCardIndex;
    while (nextIndex === appState.focusCardIndex) {
        nextIndex = Math.floor(Math.random() * STRENGTH_CARDS.length);
    }
    openFocusCardAt(nextIndex, false);
}

function renderFocusCardFaces() {
    const card = STRENGTH_CARDS[appState.focusCardIndex];
    const cat = CATEGORIES[card.category];

    document.getElementById('draw-card-counter').textContent =
        'Card ' + String(card.id).padStart(2, '0') + ' / ' + STRENGTH_CARDS.length;

    const inner = document.getElementById('focus-flip-inner');
    if (appState.isFocusFlipped) {
        inner.classList.add('is-flipped');
    } else {
        inner.classList.remove('is-flipped');
    }

    // Front Face: Strength Name, Category, Teaser & Flip Cue
    const frontEl = document.getElementById('focus-card-front');
    frontEl.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${cat.badgeBg}">
            ${cat.label}
          </span>
          <span class="font-mono text-sm font-semibold text-slate-400">
            #${String(card.id).padStart(2, '0')}
          </span>
        </div>

        <div class="my-auto py-6 text-center">
          <div class="w-12 h-1.5 ${cat.accentBar} rounded-full mx-auto mb-5"></div>
          <h3 id="draw-modal-title" class="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            ${card.name}
          </h3>
          <p class="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-4 max-w-md mx-auto">
            Before flipping: Can you guess what this strength looks like in real action?
          </p>
        </div>

        <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          <span>GAP Skills • Discovering Your Unique Design</span>
          <span class="inline-flex items-center gap-1">
            Flip for Evidence Prompt →
          </span>
        </div>
      `;

    // Back Face: All 4 Required Elements clearly structured
    const backEl = document.getElementById('focus-card-back');
    backEl.innerHTML = `
        <div>
          <div class="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                ${cat.shortLabel} • #${String(card.id).padStart(2, '0')}
              </span>
              <h4 class="text-xl font-extrabold text-slate-900 dark:text-white">
                ${card.name}
              </h4>
            </div>
            <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              Flip Front ↺
            </span>
          </div>

          <div class="mt-4 space-y-4">
            <div>
              <span class="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1">
                1. Short Explanation
              </span>
              <p class="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                ${card.explanation}
              </p>
            </div>

            <div>
              <span class="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-1">
                2. Real-World Example
              </span>
              <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/70 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                ${card.example}
              </p>
            </div>
          </div>
        </div>

        <div class="mt-4 p-4 rounded-xl bg-indigo-50/90 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/80">
          <span class="block text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-1">
            3. Evidence Prompt (Your Turn)
          </span>
          <p class="text-sm font-semibold text-slate-900 dark:text-white">
            "${card.prompt}"
          </p>
        </div>
      `;

    // Load saved reflection note for this card
    const inputEl = document.getElementById('quick-reflection-input');
    inputEl.value = appState.reflections[card.id] || '';
}

function saveCardReflection() {
    const card = STRENGTH_CARDS[appState.focusCardIndex];
    const value = document.getElementById('quick-reflection-input').value;
    appState.reflections[card.id] = value;
    saveJsonStorage(STORAGE_KEYS.reflections, appState.reflections);

    const indicator = document.getElementById('reflection-saved-indicator');
    indicator.classList.remove('opacity-0');
    setTimeout(function fadeIndicator() {
        indicator.classList.add('opacity-0');
    }, 1400);
}

/**
 * 1-Page Instruction Sheet Content & Modal
 */
function getInstructionSheetHTML(isPrintContext) {
    const headingClass = isPrintContext ? 'text-slate-900' : 'text-slate-900 dark:text-white';
    const subTextClass = isPrintContext ? 'text-slate-700' : 'text-slate-600 dark:text-slate-300';
    const boxClass = isPrintContext
        ? 'border border-slate-300 bg-slate-50 rounded-xl p-3.5'
        : 'border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4';

    return `
        <div class="border-b-2 border-slate-900 ${isPrintContext ? '' : 'dark:border-slate-700'} pb-3 flex items-start justify-between gap-4">
          <div>
            <p class="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 ${isPrintContext ? '' : 'dark:text-indigo-400'}">
              GAP Skills • Module 1: Discovering Your Unique Design
            </p>
            <h2 class="text-2xl font-extrabold ${headingClass} mt-0.5">
              The Strengths Deck — Facilitator &amp; Player Guide
            </h2>
          </div>
          <div class="text-right font-mono text-xs ${subTextClass} shrink-0">
            <div>16 Cards • 4 Pillars</div>
            <div>Time: 15–30 Mins</div>
          </div>
        </div>

        <p class="text-sm ${subTextClass}">
          <strong>Purpose:</strong> Move beyond vague claims like <em>"I am hardworking"</em> or <em>"I am creative."</em> Every card pairs a concrete workplace strength with a real-world example and an <strong>Evidence Prompt</strong> that challenges players to prove the strength using a real story from their own experience.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="${boxClass}">
            <div class="text-xs font-mono font-bold uppercase text-sky-700 mb-1">1. Analytical &amp; Problem-Solving</div>
            <p class="text-xs ${subTextClass}">Diagnostic Patience, Algorithmic Thinking, Observation, Resourcefulness</p>
          </div>
          <div class="${boxClass}">
            <div class="text-xs font-mono font-bold uppercase text-emerald-700 mb-1">2. Execution &amp; Craft</div>
            <p class="text-xs ${subTextClass}">Initiative, Persistence, Precision, Systems Thinking</p>
          </div>
          <div class="${boxClass}">
            <div class="text-xs font-mono font-bold uppercase text-amber-700 mb-1">3. Communication &amp; Leadership</div>
            <p class="text-xs ${subTextClass}">Active Listening, Calm Under Pressure, Constructive Candor, Accountability</p>
          </div>
          <div class="${boxClass}">
            <div class="text-xs font-mono font-bold uppercase text-violet-700 mb-1">4. Creative &amp; Exploratory</div>
            <p class="text-xs ${subTextClass}">Curiosity, Lateral Thinking, Synthesis, Adaptability</p>
          </div>
        </div>

        <div class="space-y-3">
          <h3 class="text-sm font-extrabold uppercase tracking-wider ${headingClass}">Three Ways to Play</h3>

          <div class="${boxClass}">
            <h4 class="font-bold text-sm ${headingClass}">Mode A: Solo Portfolio Audit (15 Minutes)</h4>
            <p class="text-xs ${subTextClass} mt-1">
              Spread all 16 cards face-up. Select <strong>3 cards</strong> you can prove with a specific story from school, volunteering, technical builds, or home life. Write down what happened, what action you took, and the result—avoiding general adjectives.
            </p>
          </div>

          <div class="${boxClass}">
            <h4 class="font-bold text-sm ${headingClass}">Mode B: Pair Interview &amp; Evidence Check (20 Minutes)</h4>
            <p class="text-xs ${subTextClass} mt-1">
              Player A draws 3 random cards and reads each Evidence Prompt aloud to Player B. Player B answers with a concrete example. Player A asks one follow-up question (<em>"What exact step did you take first?"</em>) to verify the evidence before switching roles.
            </p>
          </div>

          <div class="${boxClass}">
            <h4 class="font-bold text-sm ${headingClass}">Mode C: Team Blind-Spot Spotter (25 Minutes)</h4>
            <p class="text-xs ${subTextClass} mt-1">
              In groups of 3–4, deal 4 cards per person. Instead of picking for yourself, award <strong>1 card</strong> to another group member and cite a real moment you witnessed them demonstrate that strength during a project or rehearsal.
            </p>
          </div>
        </div>

        <div class="pt-2 border-t border-slate-200 ${isPrintContext ? '' : 'dark:border-slate-800'} flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${subTextClass}">
          <span><strong>Rule of Thumb:</strong> If you cannot name a specific moment, date, or action, keep drawing until you find one you can prove.</span>
          <span class="font-mono">GAP Skills • Growth. Attitude. Purpose.</span>
        </div>
      `;
}

function openInstructionsModal() {
    document.getElementById('instruction-sheet-body').innerHTML = getInstructionSheetHTML(false);
    const modal = document.getElementById('instructions-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeInstructionsModal() {
    const modal = document.getElementById('instructions-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function buildPlainTextInstructions() {
    return [
        'THE STRENGTHS DECK — 1-PAGE INSTRUCTION SHEET',
        'GAP Skills | Module 1: Discovering Your Unique Design (Activity 4)',
        '=================================================================',
        'PURPOSE:',
        'Move beyond vague statements ("I am hardworking") by pairing 16 concrete strengths with real-world examples and Evidence Prompts.',
        '',
        'DECK STRUCTURE (16 CARDS):',
        '- Analytical & Problem-Solving: Diagnostic Patience, Algorithmic Thinking, Observation, Resourcefulness',
        '- Execution & Craft: Initiative, Persistence, Precision, Systems Thinking',
        '- Communication & Leadership: Active Listening, Calm Under Pressure, Constructive Candor, Accountability',
        '- Creative & Exploratory: Curiosity, Lateral Thinking, Synthesis, Adaptability',
        '',
        'HOW TO PLAY:',
        '1. Solo Portfolio Audit (15m): Pick 3 cards you can back up with a real story (Situation -> Action -> Outcome).',
        '2. Pair Interview (20m): Draw 3 random cards for a partner; ask the Evidence Prompt and verify with one follow-up question.',
        '3. Team Blind-Spot Spotter (25m): Award 1 card to a teammate based on a specific moment you observed them using that strength.',
        '',
        'CORE RULE: No generic claims—every strength requires real-life evidence.'
    ].join('\n');
}

function copyInstructionSheetText() {
    copyTextToClipboard(buildPlainTextInstructions(), '1-Page Instruction Sheet copied to clipboard.');
}

/**
 * Render Printable A4/Letter Sheets (Page 1: Instructions, Pages 2-5: 2x2 Card Grids)
 */
function renderPrintSheets() {
    const container = document.getElementById('print-pages-container');
    container.innerHTML = '';

    // Page 1: 1-Page Instruction Sheet
    const instructionPage = document.createElement('div');
    instructionPage.className = 'print-sheet-page rounded-2xl shadow-md border border-slate-300 p-8 sm:p-10 flex flex-col justify-between space-y-5';
    instructionPage.innerHTML = getInstructionSheetHTML(true);
    container.appendChild(instructionPage);

    // Pages 2 to 5: 4 cards per page in a 2x2 dashed cut grid
    const cardsPerPage = 4;
    for (let i = 0; i < STRENGTH_CARDS.length; i += cardsPerPage) {
        const slice = STRENGTH_CARDS.slice(i, i + cardsPerPage);
        const pageNumber = Math.floor(i / cardsPerPage) + 2;

        const sheetPage = document.createElement('div');
        sheetPage.className = 'print-sheet-page rounded-2xl shadow-md border border-slate-300 p-6 sm:p-8 flex flex-col justify-between';

        const cardsHtml = slice.map(function buildPrintableCard(card) {
            const cat = CATEGORIES[card.category];
            return `
            <div class="cut-card rounded-xl p-5 flex flex-col justify-between bg-white" style="border-top: 4px solid ${cat.printBorder};">
              <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span style="background:${cat.printTagBg}; color:${cat.printTagText};" class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                    ${cat.shortLabel}
                  </span>
                  <span class="font-mono text-[11px] text-slate-500">
                    #${String(card.id).padStart(2, '0')} • GAP Skills
                  </span>
                </div>

                <h3 class="text-lg font-extrabold text-slate-900 tracking-tight">
                  ${card.name}
                </h3>

                <p class="text-xs text-slate-700 mt-1.5 leading-relaxed">
                  <strong>Definition:</strong> ${card.explanation}
                </p>

                <p class="text-xs text-slate-600 mt-2 leading-relaxed">
                  <strong>Example:</strong> ${card.example}
                </p>
              </div>

              <div class="mt-3 pt-2.5 border-t border-slate-200 bg-slate-50 p-2.5 rounded-lg">
                <span class="block text-[9px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  Evidence Prompt
                </span>
                <p class="text-xs font-semibold text-slate-900 mt-0.5">
                  "${card.prompt}"
                </p>
              </div>
            </div>
          `;
        }).join('');

        sheetPage.innerHTML = `
          <div class="flex items-center justify-between text-[11px] font-mono text-slate-400 pb-2 border-b border-slate-200">
            <span>THE STRENGTHS DECK — PRINTABLE PROTOTYPE SHEET</span>
            <span>PAGE ${pageNumber} OF 5 • CUT ALONG DASHED LINES</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-auto py-3 flex-1">
            ${cardsHtml}
          </div>

          <div class="text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-200 flex justify-between">
            <span>Module 1: Discovering Your Unique Design</span>
            <span>Growth • Attitude • Purpose</span>
          </div>
        `;

        container.appendChild(sheetPage);
    }
}

/**
 * User Test Log Drawer & Portfolio Evidence Export
 */
function toggleTestLogDrawer() {
    const drawer = document.getElementById('test-log-drawer');
    const isHidden = drawer.classList.contains('hidden');
    if (isHidden) {
        drawer.classList.remove('hidden');
        drawer.classList.add('flex');
        renderTestSessionsList();
    } else {
        drawer.classList.add('hidden');
        drawer.classList.remove('flex');
    }
}

function handleAddTestSession(event) {
    event.preventDefault();
    const nameInput = document.getElementById('tester-name');
    const cardsInput = document.getElementById('cards-tested');
    const feedbackInput = document.getElementById('tester-feedback');
    const revisionInput = document.getElementById('revision-action');

    const newSession = {
        id: Date.now(),
        testerName: nameInput.value.trim(),
        cardsTested: cardsInput.value.trim(),
        feedback: feedbackInput.value.trim(),
        revision: revisionInput.value.trim() || 'No wording change needed; prompt sparked clear example.',
        timestamp: new Date().toLocaleDateString()
    };

    appState.testLogs.unshift(newSession);
    saveJsonStorage(STORAGE_KEYS.testLogs, appState.testLogs);

    nameInput.value = '';
    cardsInput.value = '';
    feedbackInput.value = '';
    revisionInput.value = '';

    updateTestLogBadges();
    renderTestSessionsList();
    showToast('User test session logged.');
}

function deleteTestSession(sessionId) {
    appState.testLogs = appState.testLogs.filter(function keepSession(item) {
        return item.id !== sessionId;
    });
    saveJsonStorage(STORAGE_KEYS.testLogs, appState.testLogs);
    updateTestLogBadges();
    renderTestSessionsList();
    showToast('Test session removed.');
}

function updateTestLogBadges() {
    const count = appState.testLogs.length;
    document.getElementById('test-log-badge').textContent = String(count);

    const statusEl = document.getElementById('tester-goal-status');
    if (statusEl) {
        statusEl.textContent = count + ' / 2 Minimum Testers' + (count >= 2 ? ' ✓' : '');
        statusEl.className = count >= 2
            ? 'text-xs font-bold text-emerald-600 dark:text-emerald-400'
            : 'text-xs font-semibold text-slate-500';
    }
}

function renderTestSessionsList() {
    updateTestLogBadges();
    const container = document.getElementById('test-sessions-list');

    if (appState.testLogs.length === 0) {
        container.innerHTML = `
          <div class="text-center py-8 px-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500">
            No user tests logged yet. Use the form above after testing the deck with at least 2 people.
          </div>
        `;
        return;
    }

    container.innerHTML = '';
    appState.testLogs.forEach(function renderLogItem(item) {
        const card = document.createElement('div');
        card.className = 'p-4 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2';
        card.innerHTML = `
          <div class="flex items-start justify-between gap-2">
            <div>
              <h4 class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(item.testerName)}</h4>
              <span class="text-[11px] font-mono text-indigo-600 dark:text-indigo-400">Cards: ${escapeHtml(item.cardsTested)}</span>
            </div>
            <button type="button" onclick="deleteTestSession(${item.id})" class="text-xs text-slate-400 hover:text-rose-500 transition" aria-label="Delete session">
              Remove
            </button>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-300">
            <strong>Feedback:</strong> ${escapeHtml(item.feedback)}
          </p>
          <p class="text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1.5 rounded-lg">
            <strong>Revision:</strong> ${escapeHtml(item.revision)}
          </p>
        `;
        container.appendChild(card);
    });
}

function copyFullPortfolioEvidence() {
    const sections = [
        buildPlainTextInstructions(),
        '',
        '=================================================================',
        'USER TEST & REVISION EVIDENCE (' + appState.testLogs.length + ' SESSIONS LOGGED)',
        '================================================================='
    ];

    if (appState.testLogs.length === 0) {
        sections.push('No test sessions recorded yet.');
    } else {
        appState.testLogs.forEach(function formatLog(item, idx) {
            sections.push(
                'Test #' + (idx + 1) + ': ' + item.testerName + ' (' + item.timestamp + ')',
                'Cards Tested: ' + item.cardsTested,
                'Feedback: ' + item.feedback,
                'Revision Applied: ' + item.revision,
                '-----------------------------------------------------------------'
            );
        });
    }

    const savedReflectionIds = Object.keys(appState.reflections).filter(function hasContent(id) {
        return appState.reflections[id] && appState.reflections[id].trim().length > 0;
    });

    if (savedReflectionIds.length > 0) {
        sections.push('', 'LIVE CARD REFLECTION NOTES:');
        savedReflectionIds.forEach(function formatReflection(id) {
            const cardObj = STRENGTH_CARDS.find(function matchId(c) {
                return String(c.id) === String(id);
            });
            if (cardObj) {
                sections.push('- [' + cardObj.name + ']: ' + appState.reflections[id].trim());
            }
        });
    }

    copyTextToClipboard(sections.join('\n'), 'Portfolio evidence (Instructions + Test Log) copied!');
}

/**
 * Cross-Environment Clipboard Helper (Uses execCommand fallback for iFrame safety)
 */
function copyTextToClipboard(text, successMessage) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();

    try {
        document.execCommand('copy');
        showToast(successMessage);
    } catch (err) {
        showToast('Unable to copy automatically. Please copy from the sheet.');
    } finally {
        document.body.removeChild(textarea);
    }
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/**
 * Keyboard Shortcuts for Fast Workshop Navigation
 */
document.addEventListener('keydown', function handleGlobalKeys(e) {
    const drawModalOpen = !document.getElementById('draw-modal').classList.contains('hidden');
    const isTyping = ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName);

    if (e.key === 'Escape') {
        closeRandomDrawModal();
        closeInstructionsModal();
        const drawer = document.getElementById('test-log-drawer');
        if (!drawer.classList.contains('hidden')) {
            toggleTestLogDrawer();
        }
    } else if (drawModalOpen && !isTyping) {
        if (e.key === 'ArrowRight') {
            stepFocusCard(1);
        } else if (e.key === 'ArrowLeft') {
            stepFocusCard(-1);
        } else if (e.key === ' ') {
            e.preventDefault();
            toggleFocusCardFlip();
        }
    }
});

/**
 * Initialize Application on Load
 */
window.addEventListener('DOMContentLoaded', function initApp() {
    initializeTheme();
    renderCategoryTabs();
    renderCardsGrid();
    renderPrintSheets();
    updateTestLogBadges();
});

