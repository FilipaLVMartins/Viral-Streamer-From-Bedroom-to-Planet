// =====================================================================
//  VIRAL STREAMER: FROM BEDROOM TO PLANET
//  Lógica do jogo. Os textos estão em lang.js, as imagens em img/.
// =====================================================================

// --- CONFIGURAÇÃO DO SUPABASE (save online) ---
const SUPABASE_URL = 'https://vbwqhhqvvyebebsfldpm.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZid3FoaHF2dnllYmVic2ZsZHBtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA3MTEzOTYsImV4cCI6MjEwNjI4NzM5Nn0.iBgSTsBZYHdawgFsfMlpb_YNyEVOe-jFvlZkazRzak0';
let supabaseClient = null;
try {
    // Se não houver internet, o jogo continua a funcionar só com o save local.
    if (window.supabase) supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
} catch (e) { supabaseClient = null; }

const SAVE_KEY = 'viral_streamer_save_v11';
const OLD_SAVE_KEY = 'viral_streamer_v10_save';

// --- IMAGENS ---
const AVATAR_IMAGES = { Masculino: 'img/avatar-male.svg', Feminino: 'img/avatar-female.svg', Outro: 'img/avatar-other.svg' };
const ROOM_IMAGES = ['img/room-0.svg', 'img/room-1.svg', 'img/room-2.svg', 'img/room-3.svg', 'img/room-4.svg'];

// --- NÚMEROS DO JOGO (equilíbrio) ---
const UPGRADES = [
    { id: 'keyboard', cost: 15, vpc: 1, vps: 0 },
    { id: 'mic', cost: 50, vpc: 0, vps: 1 },
    { id: 'ringlight', cost: 350, vpc: 0, vps: 8 },
    { id: 'editor', cost: 2000, vpc: 0, vps: 45 },
    { id: 'chair', cost: 10000, vpc: 0, vps: 200 },
    { id: 'sponsor', cost: 50000, vpc: 0, vps: 1100 },
    { id: 'pc', cost: 250000, vpc: 0, vps: 6000 }
];
const HOUSES = [
    { cost: 500, retention: 0.10 },
    { cost: 2500, retention: 0.25 },
    { cost: 15000, retention: 0.50 },
    { cost: 100000, retention: 0, doubleEarnings: true }
];
const CARS = [
    { cost: 50, subs: 10 }, { cost: 120, subs: 25 }, { cost: 200, subs: 50 }, { cost: 600, subs: 150 },
    { cost: 1500, subs: 500 }, { cost: 12000, subs: 5000 }, { cost: 80000, subs: 25000 }, { cost: 350000, subs: 100000 }
];
const LIFESTYLE = [{ cost: 50 }, { cost: 300 }, { cost: 2000 }];
const MERCH = [{ cost: 100, income: 0.5 }, { cost: 500, income: 2.5 }, { cost: 2500, income: 10 }, { cost: 10000, income: 50 }];
const MARKETING = [{ cost: 50, mult: 2, secs: 30 }, { cost: 250, mult: 5, secs: 20 }, { cost: 1500, mult: 10, secs: 15 }];
const EVENTS = [
    { id: 'collab', cost: 500, baseSubBonus: 150 },
    { id: 'con', cost: 3000, baseSubBonus: 800 },
    { id: 'tournament', cost: 20000, baseSubBonus: 3500 },
    { id: 'giveaway', cost: 100000, baseSubBonus: 15000 }
];
const RANKS = [
    { subs: 0, cam: 'CAM-1', game: 'Pixel Quest 4K' },
    { subs: 100, cam: 'CAM-2', game: 'Super Block Crafter' },
    { subs: 1000, cam: 'PRO-1', game: 'Cyber Battle Royale' },
    { subs: 10000, cam: 'PRO-MAX', game: 'Grand Theft Cartoon' },
    { subs: 100000, cam: 'GALACTIC-1', game: 'Interstellar Universe' }
];
const PLAQUES = [
    { key: 'bronze', subs: 1000, icon: '🥉' },
    { key: 'silver', subs: 10000, icon: '🥈' },
    { key: 'gold', subs: 100000, icon: '🥇' },
    { key: 'diamond', subs: 1000000, icon: '💎' },
    { key: 'dark', subs: 10000000, icon: '👑' }
];
const LOCATION_LOCKS = { studio: 0, life: 500, merch: 10000, marketing: 100000 };
const FAN_COOLDOWN_MS = 45000;
const VIRAL_BOOST = { mult: 5, secs: 30 };

// --- CONQUISTAS ---
// metric = o número que é medido; target = o objetivo. Sem metric = desbloqueada por um acontecimento.
const ACHIEVEMENTS = [
    { id: 'rec_1', icon: '🔴', cat: 'channel', metric: 'clicks', target: 1 },
    { id: 'clicks_100', icon: '👆', cat: 'channel', metric: 'clicks', target: 100 },
    { id: 'clicks_1k', icon: '🖱️', cat: 'channel', metric: 'clicks', target: 1000 },
    { id: 'clicks_10k', icon: '🏅', cat: 'channel', metric: 'clicks', target: 10000 },
    { id: 'views_100', icon: '👀', cat: 'channel', metric: 'views', target: 100 },
    { id: 'views_10k', icon: '📈', cat: 'channel', metric: 'views', target: 1e4 },
    { id: 'views_100k', icon: '🎥', cat: 'channel', metric: 'views', target: 1e5 },
    { id: 'views_1m', icon: '💎', cat: 'channel', metric: 'views', target: 1e6 },
    { id: 'views_10m', icon: '📺', cat: 'channel', metric: 'views', target: 1e7 },
    { id: 'views_1b', icon: '🌍', cat: 'channel', metric: 'views', target: 1e9 },
    { id: 'subs_100', icon: '🌱', cat: 'channel', metric: 'subs', target: 100 },
    { id: 'subs_1k', icon: '⭐', cat: 'channel', metric: 'subs', target: 1000 },
    { id: 'subs_10k', icon: '🌟', cat: 'channel', metric: 'subs', target: 1e4 },
    { id: 'subs_50k', icon: '🚀', cat: 'channel', metric: 'subs', target: 5e4 },
    { id: 'subs_100k', icon: '🎖️', cat: 'channel', metric: 'subs', target: 1e5 },
    { id: 'subs_1m', icon: '🏆', cat: 'channel', metric: 'subs', target: 1e6 },
    { id: 'subs_10m', icon: '👑', cat: 'channel', metric: 'subs', target: 1e7 },
    { id: 'planet_rank', icon: '🪐', cat: 'channel', metric: 'rank', target: 4 },
    { id: 'plaques_all', icon: '🧱', cat: 'channel', metric: 'plaques', target: 5 },
    { id: 'viral_event', icon: '🔥', cat: 'channel' },
    { id: 'upgrade_first', icon: '🛠️', cat: 'money', metric: 'upgradeLevels', target: 1 },
    { id: 'upgrades_50', icon: '🧰', cat: 'money', metric: 'upgradeLevels', target: 50 },
    { id: 'donation_first', icon: '💶', cat: 'money', metric: 'donations', target: 1 },
    { id: 'donations_100', icon: '💸', cat: 'money', metric: 'donations', target: 100 },
    { id: 'money_1k', icon: '💰', cat: 'money', metric: 'money', target: 1000 },
    { id: 'money_100k', icon: '🏦', cat: 'money', metric: 'money', target: 1e5 },
    { id: 'merch_first', icon: '👕', cat: 'money', metric: 'merch', target: 1 },
    { id: 'marketing_first', icon: '📢', cat: 'money', metric: 'marketing', target: 1 },
    { id: 'house_first', icon: '🏠', cat: 'life', metric: 'houses', target: 1 },
    { id: 'houses_all', icon: '🏘️', cat: 'life', metric: 'houses', target: 4 },
    { id: 'car_first', icon: '🚲', cat: 'life', metric: 'cars', target: 1 },
    { id: 'jet', icon: '🛩️', cat: 'life', metric: 'jet', target: 1 },
    { id: 'social_first', icon: '☕', cat: 'life', metric: 'social', target: 1 },
    { id: 'collab_first', icon: '🤝', cat: 'events', metric: 'ev_collab', target: 1 },
    { id: 'event_first', icon: '🎟️', cat: 'events', metric: 'ev_con', target: 1 },
    { id: 'tournament_first', icon: '🏆', cat: 'events', metric: 'ev_tournament', target: 1 },
    { id: 'giveaway_first', icon: '🎁', cat: 'events', metric: 'ev_giveaway', target: 1 },
    { id: 'fans_10', icon: '💬', cat: 'events', metric: 'fanTalks', target: 10 },
    { id: 'fans_50', icon: '💜', cat: 'events', metric: 'fanTalks', target: 50 },
    { id: 'random_10', icon: '🎲', cat: 'events', metric: 'randomEvents', target: 10 },
    { id: 'speed_clicker', icon: '⚡', cat: 'secret', secret: true },
    { id: 'night_owl', icon: '🦉', cat: 'secret', secret: true },
    { id: 'calm_hater', icon: '🧘', cat: 'secret', secret: true },
    { id: 'kind_heart', icon: '💗', cat: 'secret', secret: true }
];
const ACH_CATEGORIES = ['channel', 'money', 'life', 'events', 'secret'];

// --- ESTADO DO JOGO ---
function newPlayerId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'p-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
}

function defaultState() {
    return {
        version: 11,
        playerId: newPlayerId(),
        lang: 'pt',
        currentLocation: 'studio',
        userProfile: { name: '', gender: 'Masculino', age: 20, category: 'Games' },
        plaquesUnlocked: { bronze: false, silver: false, gold: false, diamond: false, dark: false },
        views: 0,
        totalViews: 0,
        money: 0,
        bonusSubscribers: 0,
        soundEnabled: true,
        musicEnabled: true,
        interactCooldownEnd: 0,
        lastRank: 0,
        upgrades: UPGRADES.map(u => ({ count: 0, cost: u.cost })),
        houses: HOUSES.map(() => false),
        cars: CARS.map(() => false),
        lifestyle: LIFESTYLE.map(() => 0),
        merch: MERCH.map(() => 0),
        events: EVENTS.map(e => ({ count: 0, cost: e.cost })),
        achievements: {},
        stats: { clicks: 0, fanTalks: 0, donations: 0, randomEvents: 0, marketing: 0 }
    };
}

let gameState = defaultState();

// Valores calculados (não são guardados)
let derived = { viewsPerClick: 1, viewsPerSecond: 0, moneyPerSecond: 0 };
let boosts = []; // { type, mult, endsAt } - bónus temporários; nunca são guardados (corrige o bónus "para sempre")

const t = () => I18N[gameState.lang] || I18N.pt;
const $ = id => document.getElementById(id);
const fill = (text, vars) => String(text).replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] !== undefined ? vars[k] : m));

// --- FORMATAÇÃO DE NÚMEROS ---
function formatNumber(num) {
    const locale = t().numberLocale;
    num = Math.floor(num);
    if (Math.abs(num) < 10000) return num.toLocaleString(locale);
    return new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 }).format(num);
}

function formatMoney(num) {
    const locale = t().numberLocale;
    const opts = { style: 'currency', currency: 'EUR' };
    if (Math.abs(num) >= 100000) Object.assign(opts, { notation: 'compact', maximumFractionDigits: 1 });
    return new Intl.NumberFormat(locale, opts).format(num);
}

function signed(n, formatter) {
    return (n >= 0 ? '+' : '−') + formatter(Math.abs(n));
}

// --- ÁUDIO SINTETIZADO ---
const AudioCtor = window.AudioContext || window.webkitAudioContext;
const audioCtx = AudioCtor ? new AudioCtor() : null;
let bgMusicTimer = null;
let musicStep = 0;
const bgNotes = [261.63, 329.63, 392.00, 523.25, 293.66, 349.23, 440.00, 587.33];

function playTone(freq, type, duration, vol = 0.1) {
    if (!gameState.soundEnabled || !audioCtx) return;
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(vol, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
}

function startBgMusic() {
    if (bgMusicTimer || !audioCtx) return;
    bgMusicTimer = setInterval(() => {
        if (!gameState.musicEnabled) return;
        try {
            const freq = bgNotes[musicStep % bgNotes.length];
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.012, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.25);
            musicStep++;
        } catch (e) {}
    }, 350);
}

// Os browsers só deixam tocar som depois do primeiro clique do jogador.
function wakeAudio() {
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    startBgMusic();
}
document.addEventListener('pointerdown', wakeAudio, { once: true });

function playClickSFX() { playTone(600, 'sine', 0.08); }
function playBuySFX() {
    playTone(520, 'triangle', 0.1);
    setTimeout(() => playTone(784, 'triangle', 0.15), 80);
}
function playAchievementSFX() {
    playTone(523, 'sine', 0.1);
    setTimeout(() => playTone(659, 'sine', 0.1), 100);
    setTimeout(() => playTone(784, 'sine', 0.2), 200);
}
function playBadSFX() {
    playTone(330, 'sawtooth', 0.15, 0.05);
    setTimeout(() => playTone(220, 'sawtooth', 0.25, 0.05), 120);
}

// --- CÁLCULOS ---
function earningsMultiplier() {
    return HOUSES.some((h, i) => h.doubleEarnings && gameState.houses[i]) ? 2 : 1;
}

function retentionBonus() {
    return HOUSES.reduce((sum, h, i) => sum + (gameState.houses[i] ? h.retention : 0), 0);
}

function getSubs() {
    const base = Math.floor(Math.sqrt(gameState.totalViews) * (1 + retentionBonus()));
    return Math.max(0, base + Math.floor(gameState.bonusSubscribers || 0));
}

function upgradeGain(index, count) {
    if (count <= 0) return 0;
    const up = UPGRADES[index];
    const base = index === 0 ? up.vpc : up.vps;
    return Math.floor(base * count * (1 + (count - 1) * 0.12));
}

function recalculateStats() {
    let vpc = 1, vps = 0;
    gameState.upgrades.forEach((up, i) => {
        if (UPGRADES[i].vpc) vpc += upgradeGain(i, up.count);
        else vps += upgradeGain(i, up.count);
    });
    const em = earningsMultiplier();
    derived.viewsPerClick = vpc * em;
    derived.viewsPerSecond = vps * em;
    derived.moneyPerSecond = gameState.merch.reduce((sum, c, i) => sum + c * MERCH[i].income, 0) * em;
}

function getMultiplier() {
    const now = Date.now();
    boosts = boosts.filter(b => b.endsAt > now);
    let marketing = 1, others = 1;
    boosts.forEach(b => {
        if (b.type === 'marketing') marketing = Math.max(marketing, b.mult);
        else others *= b.mult;
    });
    return marketing * others;
}

function addBoost(type, mult, secs) {
    boosts.push({ type, mult, endsAt: Date.now() + secs * 1000 });
}

// Recompensas das conversas crescem com o canal, para continuarem a valer a pena.
function rewardScale() {
    return Math.max(1, Math.sqrt(getSubs() / 1000));
}

function getRankIndex(subs) {
    let idx = 0;
    RANKS.forEach((r, i) => { if (subs >= r.subs) idx = i; });
    return idx;
}

function addViews(amount) {
    gameState.views = Math.max(0, gameState.views + amount);
    if (amount > 0) gameState.totalViews += amount;
}

// --- MÉTRICAS DAS CONQUISTAS ---
function getMetric(metric) {
    const s = gameState.stats;
    switch (metric) {
        case 'clicks': return s.clicks;
        case 'views': return gameState.totalViews;
        case 'subs': return getSubs();
        case 'rank': return getRankIndex(getSubs());
        case 'plaques': return Object.values(gameState.plaquesUnlocked).filter(Boolean).length;
        case 'upgradeLevels': return gameState.upgrades.reduce((a, u) => a + u.count, 0);
        case 'donations': return s.donations;
        case 'money': return gameState.money;
        case 'merch': return gameState.merch.reduce((a, c) => a + c, 0);
        case 'marketing': return s.marketing;
        case 'houses': return gameState.houses.filter(Boolean).length;
        case 'cars': return gameState.cars.filter(Boolean).length;
        case 'jet': return gameState.cars[CARS.length - 1] ? 1 : 0;
        case 'social': return gameState.lifestyle.reduce((a, c) => a + c, 0);
        case 'fanTalks': return s.fanTalks;
        case 'randomEvents': return s.randomEvents;
        default:
            if (metric.startsWith('ev_')) {
                const idx = EVENTS.findIndex(e => 'ev_' + e.id === metric);
                return idx >= 0 ? gameState.events[idx].count : 0;
            }
            return 0;
    }
}

// --- GUARDAR / CARREGAR ---
let lastCloudSave = 0;
let resetting = false;

function saveGame(forceCloud = false) {
    if (resetting) return;
    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(gameState));
    } catch (e) {}

    if (!supabaseClient || !gameState.userProfile.name) return;
    const now = Date.now();
    if (!forceCloud && now - lastCloudSave < 15000) return;
    lastCloudSave = now;
    // O id do jogador é único (antes era o nome, e dois jogadores com o mesmo nome apagavam o save um do outro).
    supabaseClient.from('saves')
        .upsert({ player_id: gameState.playerId, game_data: gameState })
        .then(() => {}, () => {});
}

// Junta um save (novo ou antigo) com o estado por defeito, sem perder conquistas/itens novos.
function migrateSave(saved) {
    const base = defaultState();
    if (!saved || typeof saved !== 'object') return base;

    const pick = (k) => (saved[k] !== undefined ? saved[k] : base[k]);
    ['lang', 'currentLocation', 'views', 'totalViews', 'money', 'bonusSubscribers',
        'soundEnabled', 'musicEnabled', 'interactCooldownEnd', 'lastRank', 'playerId']
        .forEach(k => { base[k] = pick(k); });
    if (!I18N[base.lang]) base.lang = 'pt';
    base.views = Number(base.views) || 0;
    base.totalViews = Number(base.totalViews) || 0;
    base.money = Number(base.money) || 0;
    base.bonusSubscribers = Number(base.bonusSubscribers) || 0;

    if (saved.userProfile) Object.assign(base.userProfile, saved.userProfile);
    if (!AVATAR_IMAGES[base.userProfile.gender]) base.userProfile.gender = 'Masculino';
    if (!I18N.pt.categories[base.userProfile.category]) base.userProfile.category = 'Games';
    if (saved.plaquesUnlocked) Object.assign(base.plaquesUnlocked, saved.plaquesUnlocked);
    if (saved.stats) Object.assign(base.stats, saved.stats);

    const countOf = (v) => (typeof v === 'object' && v !== null ? Number(v.count) || 0 : Number(v) || 0);

    (saved.upgrades || []).forEach((u, i) => {
        if (!base.upgrades[i] || !u) return;
        base.upgrades[i].count = countOf(u);
        if (u.cost) base.upgrades[i].cost = u.cost;
    });
    (saved.events || []).forEach((e, i) => {
        if (!base.events[i] || !e) return;
        base.events[i].count = countOf(e);
        if (e.cost) base.events[i].cost = e.cost;
    });
    (saved.houses || []).forEach((h, i) => { if (i < base.houses.length) base.houses[i] = h === true || countOf(h) > 0; });
    (saved.cars || []).forEach((c, i) => { if (i < base.cars.length) base.cars[i] = c === true || countOf(c) > 0; });
    (saved.lifestyle || []).forEach((l, i) => { if (i < base.lifestyle.length) base.lifestyle[i] = countOf(l); });
    (saved.merch || []).forEach((m, i) => { if (i < base.merch.length) base.merch[i] = countOf(m); });

    // Conquistas: o formato antigo era uma lista [{id, unlocked}], o novo é {id: true}.
    if (Array.isArray(saved.achievements)) {
        saved.achievements.forEach(a => { if (a && a.unlocked) base.achievements[a.id] = true; });
    } else if (saved.achievements && typeof saved.achievements === 'object') {
        Object.assign(base.achievements, saved.achievements);
    }
    return base;
}

function loadGame() {
    let raw = null;
    try { raw = localStorage.getItem(SAVE_KEY) || localStorage.getItem(OLD_SAVE_KEY); } catch (e) {}
    if (raw) {
        try { gameState = migrateSave(JSON.parse(raw)); } catch (e) { gameState = defaultState(); }
    }
    recalculateStats();
}

// --- NOTIFICAÇÕES (fila, para não se taparem umas às outras) ---
const toastQueue = [];
let toastBusy = false;

function showToast(header, text, icon = '🏆') {
    toastQueue.push({ header, text, icon });
    if (!toastBusy) nextToast();
}

function nextToast() {
    const toast = $('achievement-toast');
    const item = toastQueue.shift();
    if (!item || !toast) { toastBusy = false; return; }
    toastBusy = true;
    $('toast-header').textContent = item.header;
    $('toast-desc').textContent = item.text;
    $('toast-icon').textContent = item.icon;
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.add('hidden');
        setTimeout(nextToast, 350);
    }, 3000);
}

// --- JANELAS (fila, para as placas e eventos não aparecerem por cima umas das outras) ---
const modalQueue = [];

function isModalOpen() {
    return ['setup-modal', 'cutscene-modal', 'plaque-modal'].some(id => !$(id).classList.contains('hidden'));
}

function queueModal(openFn) {
    if (isModalOpen()) modalQueue.push(openFn);
    else openFn();
}

function closeModal(id) {
    $(id).classList.add('hidden');
    const next = modalQueue.shift();
    if (next) setTimeout(next, 250);
}

// --- CONQUISTAS ---
function unlockAchievement(id) {
    if (gameState.achievements[id]) return;
    const def = ACHIEVEMENTS.find(a => a.id === id);
    if (!def) return;
    gameState.achievements[id] = true;
    showToast(t().toastAchievement, t().achievements[id].title, def.icon);
    playAchievementSFX();
    updateAchievementsView();
    saveGame();
}

function checkAchievements() {
    ACHIEVEMENTS.forEach(a => {
        if (a.metric && !gameState.achievements[a.id] && getMetric(a.metric) >= a.target) unlockAchievement(a.id);
    });
    if (new Date().getHours() === 3) unlockAchievement('night_owl');
}

function renderAchievements() {
    const listEl = $('achievements-list');
    if (!listEl) return;
    listEl.innerHTML = '';
    const tr = t();

    ACH_CATEGORIES.forEach(cat => {
        const header = document.createElement('div');
        header.className = 'achieve-category';
        header.textContent = tr.achCategories[cat];
        listEl.appendChild(header);

        ACHIEVEMENTS.filter(a => a.cat === cat).forEach(a => {
            const card = document.createElement('div');
            card.className = 'achievement-card';
            card.id = `ach-${a.id}`;
            card.innerHTML = `
                <div class="achieve-icon"></div>
                <div class="achieve-info">
                    <h4></h4>
                    <p></p>
                    ${a.metric ? '<div class="achieve-bar"><div class="achieve-bar-fill"></div></div><span class="achieve-progress"></span>' : ''}
                </div>`;
            listEl.appendChild(card);
        });
    });
    updateAchievementsView();
}

// Atualiza as conquistas sem redesenhar a lista toda (antes era redesenhada 10x por segundo).
function updateAchievementsView() {
    const tr = t();
    let unlocked = 0;
    ACHIEVEMENTS.forEach(a => {
        const card = $(`ach-${a.id}`);
        const done = !!gameState.achievements[a.id];
        if (done) unlocked++;
        if (!card) return;
        const hidden = a.secret && !done;
        card.classList.toggle('unlocked', done);
        card.querySelector('.achieve-icon').textContent = hidden ? '❔' : a.icon;
        card.querySelector('h4').textContent = hidden ? tr.secretTitle : `${tr.achievements[a.id].title} ${done ? '✅' : '🔒'}`;
        card.querySelector('p').textContent = hidden ? tr.secretDesc : tr.achievements[a.id].desc;
        if (a.metric) {
            const cur = Math.min(getMetric(a.metric), a.target);
            const pct = done ? 100 : Math.floor((cur / a.target) * 100);
            card.querySelector('.achieve-bar-fill').style.width = pct + '%';
            const fmt = a.metric === 'money' ? formatMoney : formatNumber;
            card.querySelector('.achieve-progress').textContent = done ? '' : `${fmt(cur)} / ${fmt(a.target)}`;
        }
    });
    $('achievements-count').textContent = `${unlocked}/${ACHIEVEMENTS.length}`;
}

// --- PLACAS ---
function checkPlaques(subs) {
    PLAQUES.forEach(p => {
        const wallEl = $(`wall-plaque-${p.key}`);
        if (subs >= p.subs) {
            if (wallEl) wallEl.classList.remove('locked');
            if (!gameState.plaquesUnlocked[p.key]) {
                gameState.plaquesUnlocked[p.key] = true;
                queueModal(() => openPlaqueModal(p));
                saveGame();
            }
        } else if (wallEl) {
            wallEl.classList.add('locked');
        }
    });
}

function openPlaqueModal(p) {
    const tr = t();
    $('modal-plaque-icon').textContent = p.icon;
    $('modal-plaque-header').textContent = tr.plaqueUnlockedHeader;
    $('plaque-user-name').textContent = gameState.userProfile.name || 'STREAMER';
    $('plaque-category-desc').textContent = fill(tr.plaqueCategoryDesc, { subs: formatNumber(p.subs) });
    $('plaque-title-text').textContent = `${tr.plaqueHeaderTitle} ${tr.plaques[p.key].toUpperCase()}!`;
    $('plaque-subtext').textContent = tr.plaqueSubtextText;
    $('close-plaque-btn').textContent = tr.plaqueCloseBtn;
    $('plaque-modal').classList.remove('hidden');
    playAchievementSFX();
}

$('close-plaque-btn').addEventListener('click', () => closeModal('plaque-modal'));

// --- CHAT, DONATIVOS E NOTÍCIAS ---
function addChatMessage(user, text) {
    const chat = $('chat-messages');
    if (!chat) return;
    const line = document.createElement('div');
    line.className = 'chat-line';
    const name = document.createElement('span');
    name.className = 'chat-user';
    name.textContent = user + ': ';
    line.appendChild(name);
    line.appendChild(document.createTextNode(text));
    chat.appendChild(line);
    while (chat.children.length > 30) chat.removeChild(chat.firstChild);
    chat.scrollTop = chat.scrollHeight;
}

function resetChat() {
    const chat = $('chat-messages');
    if (chat) chat.innerHTML = '';
    addChatMessage('ModBot', t().welcomeChat);
}

function randomFrom(list) { return list[Math.floor(Math.random() * list.length)]; }

function randomChatMessage() {
    const tr = t();
    const byCat = tr.chat[gameState.userProfile.category] || [];
    const pool = Math.random() < 0.5 && byCat.length ? byCat : tr.chat.common;
    addChatMessage(randomFrom(tr.donators), fill(randomFrom(pool), { name: gameState.userProfile.name || 'Streamer' }));
}

function triggerRandomDonation() {
    const tr = t();
    const user = randomFrom(tr.donators);
    const msg = randomFrom(tr.donationMsgs);
    const amount = Math.round((Math.random() * 20 + 2) * Math.min(50, rewardScale()) * 100) / 100;

    gameState.money += amount;
    gameState.stats.donations++;

    const feed = $('donations-feed');
    if (!feed) return;
    const item = document.createElement('div');
    item.className = 'donation-item';
    item.innerHTML = '<span class="donation-user"></span> <span class="donation-verb"></span> <span class="donation-amount"></span>: <span class="donation-msg"></span>';
    item.querySelector('.donation-user').textContent = user;
    item.querySelector('.donation-verb').textContent = tr.donated;
    item.querySelector('.donation-amount').textContent = formatMoney(amount);
    item.querySelector('.donation-msg').textContent = `“${msg}”`;
    feed.appendChild(item);
    while (feed.children.length > 20) feed.removeChild(feed.firstChild);
    feed.scrollTop = feed.scrollHeight;
}

function addNewsItem(text) {
    const feed = $('news-feed');
    if (!feed) return;
    const item = document.createElement('div');
    item.className = 'news-item';
    item.textContent = text;
    feed.appendChild(item);
    while (feed.children.length > 20) feed.removeChild(feed.firstChild);
    feed.scrollTop = feed.scrollHeight;
}

setInterval(() => {
    if (!gameState.userProfile.name) return;
    if (Math.random() < 0.55) randomChatMessage();
    if (Math.random() < 0.25) triggerRandomDonation();
}, 3000);

// --- CONVERSAS / CUTSCENES ---
// Mostra uma história com escolhas. "apply" recebe o resultado escolhido e devolve os ganhos {subs, money, views}.
function openStory(story, apply, onDone) {
    const tr = t();
    const vars = { name: gameState.userProfile.name || 'Streamer' };
    $('cut-badge').textContent = story.badge;
    $('cut-title').textContent = fill(story.title, vars);
    $('cut-npc-name').textContent = story.npcName;
    $('cut-npc-avatar').textContent = story.avatar;
    $('cut-dialogue').textContent = `“${fill(story.dialogue, vars)}”`;

    const result = $('cut-result');
    result.classList.add('hidden');
    const choices = $('cut-choices');
    choices.innerHTML = '';
    choices.classList.remove('hidden');

    story.choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = fill(choice.text, vars);
        btn.onclick = () => {
            const failed = !!choice.risk && Math.random() < choice.risk.chance;
            const outcome = failed ? Object.assign({}, choice, choice.risk) : choice;
            const gains = apply(outcome) || {};

            if (outcome.boost) addBoost(outcome.boost.type, outcome.boost.mult, outcome.boost.secs);
            if (choice.achievement && !failed) unlockAchievement(choice.achievement);

            // Mostrar o resultado
            choices.classList.add('hidden');
            result.classList.remove('hidden');
            result.classList.toggle('bad', failed);
            $('cut-result-title').textContent = failed ? tr.resultBad : tr.resultGood;
            $('cut-result-text').textContent = fill(outcome.feedback, vars);
            const parts = [];
            if (gains.subs) parts.push(`${signed(gains.subs, formatNumber)} ${tr.subsShort}`);
            if (gains.money) parts.push(signed(gains.money, formatMoney));
            if (gains.views) parts.push(`${signed(gains.views, formatNumber)} views`);
            if (outcome.boost) parts.push(`views x${outcome.boost.mult} (${outcome.boost.secs}s)`);
            $('cut-result-gains').textContent = parts.join('  •  ');
            $('cut-continue').textContent = tr.continueBtn;
            $('cut-continue').onclick = () => {
                closeModal('cutscene-modal');
                if (onDone) onDone();
            };

            if (failed) playBadSFX(); else playBuySFX();
            recalculateStats();
            updateUI();
            saveGame();
        };
        choices.appendChild(btn);
    });

    $('cutscene-modal').classList.remove('hidden');
}

// Ganhos de conversas com fãs e acontecimentos (crescem com o tamanho do canal)
function applyScaledGains(outcome) {
    const scale = rewardScale();
    const subs = Math.round((outcome.subs || 0) * scale);
    const money = Math.round((outcome.money || 0) * scale * 100) / 100;
    const views = Math.round((outcome.views || 0) * scale);
    gameState.bonusSubscribers += subs;
    gameState.money = Math.max(0, gameState.money + money);
    addViews(views);
    return { subs, money, views };
}

function applyFlatGains(outcome) {
    const subs = outcome.subs || 0, money = outcome.money || 0, views = outcome.views || 0;
    gameState.bonusSubscribers += subs;
    gameState.money = Math.max(0, gameState.money + money);
    addViews(views);
    return { subs, money, views };
}

// Escolhe uma história ao acaso, sem repetir a última.
const lastPicked = {};
function pickStory(list, key) {
    if (list.length === 1) return list[0];
    let idx;
    do { idx = Math.floor(Math.random() * list.length); } while (idx === lastPicked[key]);
    lastPicked[key] = idx;
    return list[idx];
}

// --- BOTÃO "INTERAGIR COM OS FÃS" ---
$('interact-fans-btn').addEventListener('click', () => {
    if (Date.now() < gameState.interactCooldownEnd || isModalOpen()) return;
    const story = pickStory(t().fanStories, 'fan');
    gameState.interactCooldownEnd = Date.now() + FAN_COOLDOWN_MS;
    gameState.stats.fanTalks++;
    openStory(story, applyScaledGains);
});

function updateInteractCooldownBtn() {
    const btn = $('interact-fans-btn');
    const remaining = Math.ceil((gameState.interactCooldownEnd - Date.now()) / 1000);
    const text = remaining > 0 ? `⏳ ${t().cooldownWait} (${remaining}s)` : t().interactFansBtn;
    btn.disabled = remaining > 0;
    if (btn.textContent !== text) btn.textContent = text;
}

// --- ACONTECIMENTOS INESPERADOS ---
function triggerViral() {
    addBoost('viral', VIRAL_BOOST.mult, VIRAL_BOOST.secs);
    addNewsItem(t().viralNews);
    showToast(t().toastInfo, t().viralNews, '🚀');
    unlockAchievement('viral_event');
}

function scheduleRandomEvent() {
    const delay = 75000 + Math.random() * 75000; // entre 75 e 150 segundos
    setTimeout(() => {
        runRandomEvent();
        scheduleRandomEvent();
    }, delay);
}

function runRandomEvent() {
    if (document.hidden || isModalOpen() || !gameState.userProfile.name || getSubs() < 50) return;
    gameState.stats.randomEvents++;
    const keys = ['raid', 'sponsor', 'drama', 'netdown', 'hype', 'viral'];
    const key = randomFrom(keys);
    if (key === 'viral') { triggerViral(); return; }
    openStory(t().randomEvents[key], applyScaledGains);
}

// --- ATUALIZAR O ECRÃ ---
const setTxt = (id, txt) => {
    const el = $(id);
    if (el && txt !== undefined && el.textContent !== String(txt)) el.textContent = txt;
};

// Textos fixos: só mudam quando se troca de idioma.
function applyLanguage() {
    const tr = t();
    document.documentElement.lang = tr.htmlLang;

    setTxt('live-badge-text', tr.liveBadge);
    setTxt('label-total-views', tr.totalViews);
    setTxt('label-vps', tr.vps);
    setTxt('label-money-title', tr.labelMoneyTitle);
    setTxt('label-streaming', tr.streaming);
    setTxt('rec-btn-title', tr.recTitle);
    setTxt('rec-btn-sub', tr.recSub);
    setTxt('chat-header', tr.chatHeader);
    setTxt('title-upgrades', tr.titleUpgrades);
    setTxt('label-donations-title', tr.donationsTitle);
    setTxt('label-news-title', tr.newsTitle);
    setTxt('label-events-subtext', tr.eventsSubtext);
    setTxt('edit-profile-btn', tr.editProfileBtn);
    setTxt('save-btn', tr.saveBtn);
    setTxt('reset-btn', tr.resetBtn);
    setTxt('title-stream', tr.titleStream);
    setTxt('tab-events-btn', tr.tabEvents);
    setTxt('tab-achievements-btn', tr.tabAchievements);
    setTxt('title-achievements-progress', tr.totalProgress);
    setTxt('title-houses', tr.titleHouses);
    setTxt('title-cars', tr.titleCars);
    setTxt('title-lifestyle', tr.titleLifestyle);
    setTxt('title-merch', tr.titleMerch);
    setTxt('subtext-merch', tr.subtextMerch);
    setTxt('title-marketing', tr.titleMarketing);
    setTxt('subtext-marketing', tr.subtextMarketing);
    setTxt('banner-life-title', tr.bannerLife);
    setTxt('banner-merch-title', tr.bannerMerch);
    setTxt('banner-marketing-title', tr.bannerMarketing);
    setTxt('nav-label-studio', tr.navStudio);

    PLAQUES.forEach(p => {
        const el = $(`wall-plaque-${p.key}`);
        if (el) el.title = `${tr.plaques[p.key]} (${formatNumber(p.subs)})`;
    });

    // Ecrã inicial / editar perfil
    setTxt('setup-subtitle', tr.loginSubtitle);
    setTxt('label-setup-name', tr.labelName);
    $('input-name').placeholder = tr.namePlaceholder;
    setTxt('label-setup-gender', tr.labelGender);
    setTxt('label-setup-age', tr.labelAge);
    setTxt('label-setup-category', tr.labelContent);
    Object.keys(tr.genders).forEach(k => setTxt(`opt-gender-${k}`, tr.genders[k]));
    Object.keys(tr.categories).forEach(k => setTxt(`opt-cat-${k}`, tr.categories[k]));
    updateSetupMode();

    $('lang-select').value = gameState.lang;
    resetChat();
    rebuildAllDOMs();
    renderAchievements();
    updateUI();
}

function updateSetupMode() {
    const editing = !!gameState.userProfile.name;
    setTxt('setup-title', editing ? t().editProfileBtn : t().loginTitle);
    setTxt('btn-setup-start', editing ? t().btnSaveProfile : t().btnStartCareer);
}

let lastRenderedRank = -1;

function updateRankAndAvatar(subs) {
    const rankIndex = getRankIndex(subs);
    const conf = RANKS[rankIndex];
    const tr = t();
    setTxt('rank-display', tr.ranks[rankIndex]);
    setTxt('webcam-tier', conf.cam);
    setTxt('game-title', `${tr.categoryShort[gameState.userProfile.category] || ''} • ${conf.game}`);

    if (rankIndex !== lastRenderedRank) {
        lastRenderedRank = rankIndex;
        $('room-img').src = ROOM_IMAGES[rankIndex];
    }
    const avatarSrc = AVATAR_IMAGES[gameState.userProfile.gender] || AVATAR_IMAGES.Masculino;
    if (!$('main-stream-img').src.endsWith(avatarSrc)) $('main-stream-img').src = avatarSrc;

    if (rankIndex > (gameState.lastRank || 0)) {
        gameState.lastRank = rankIndex;
        addNewsItem(fill(tr.newsRank, { rank: tr.ranks[rankIndex] }));
        saveGame();
    }
}

function updateBoostBanner() {
    const banner = $('event-banner');
    const now = Date.now();
    getMultiplier();
    if (!boosts.length) {
        banner.classList.remove('show');
        return;
    }
    const tr = t();
    const labels = { viral: tr.boostViral, marketing: tr.boostMarketing, netdown: tr.boostNetDown, hype: tr.boostHype };
    const text = boosts.map(b => `${fill(labels[b.type], { mult: b.mult })} (${Math.ceil((b.endsAt - now) / 1000)}s)`).join('   ');
    setTxt('event-banner', text);
    banner.classList.add('show');
    banner.classList.toggle('bad', boosts.every(b => b.mult < 1));
}

// Números e botões: atualizados várias vezes por segundo.
function updateUI() {
    const tr = t();
    const subs = getSubs();
    const mult = getMultiplier();

    setTxt('views-display', formatNumber(gameState.views));
    setTxt('vps-display', formatNumber(derived.viewsPerSecond * mult));
    setTxt('balance-display', formatMoney(gameState.money));
    setTxt('money-rate', derived.moneyPerSecond > 0 ? `+${formatMoney(derived.moneyPerSecond)}/s` : '');
    setTxt('subscribers-display', `👥 ${formatNumber(subs)} ${tr.subs}`);
    setTxt('channel-name-text', gameState.userProfile.name || 'Viral Streamer');
    const u = gameState.userProfile;
    setTxt('user-info-display', `${tr.categoryShort[u.category] || ''} • ${u.age || 20} ${tr.yearsOld}`);
    setTxt('sound-btn', `${tr.sfxBtn} ${gameState.soundEnabled ? tr.on : tr.off}`);
    setTxt('music-btn', `${tr.musicBtn} ${gameState.musicEnabled ? tr.musicOn : tr.musicOff}`);

    updateRankAndAvatar(subs);
    checkPlaques(subs);
    updateNavigationButtons(subs);
    updateUpgradeButtonsState();
    updateEventButtonsState();
    updateLifeButtonsState();
    updateMerchButtonsState();
    updateMarketingButtonsState();
    updateInteractCooldownBtn();
    updateBoostBanner();
}

// --- NAVEGAÇÃO ENTRE LOCAIS ---
function switchLocation(key) {
    if (getSubs() < (LOCATION_LOCKS[key] || 0)) return;
    gameState.currentLocation = key;
    document.querySelectorAll('.location-section').forEach(sec => sec.classList.add('hidden'));
    document.querySelectorAll('.nav-loc-btn').forEach(btn => btn.classList.remove('active'));
    $(`location-${key}`).classList.remove('hidden');
    $(`nav-btn-${key}`).classList.add('active');
    document.body.classList.toggle('in-studio', key === 'studio');
}

function updateNavigationButtons(subs) {
    const tr = t();
    const labels = { life: tr.navLife, merch: tr.navMerch, marketing: tr.navMarketing };
    Object.keys(labels).forEach(key => {
        const btn = $(`nav-btn-${key}`);
        const unlocked = subs >= LOCATION_LOCKS[key];
        btn.disabled = !unlocked;
        setTxt(`nav-label-${key}`, unlocked ? labels[key] : fill(tr.reqLock, { subs: formatNumber(LOCATION_LOCKS[key]) }));
    });
}

// --- BOTÃO DE GRAVAR ---
const clickBtn = $('click-btn');
let recentClicks = [];

clickBtn.addEventListener('click', (e) => {
    const gained = derived.viewsPerClick * getMultiplier();
    addViews(gained);
    gameState.stats.clicks++;

    const now = Date.now();
    recentClicks = recentClicks.filter(ts => now - ts < 3000);
    recentClicks.push(now);
    if (recentClicks.length >= 20) unlockAchievement('speed_clicker');

    // Pequena hipótese de um vídeo ficar viral
    if (Math.random() < 0.002 && !boosts.some(b => b.type === 'viral')) triggerViral();

    playClickSFX();
    createFloatText(e, `+${formatNumber(gained)}`);
    updateUI();
});

function createFloatText(e, text) {
    const rect = clickBtn.getBoundingClientRect();
    const floatEl = document.createElement('div');
    floatEl.className = 'float-text';
    floatEl.textContent = text;
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    floatEl.style.left = `${x - 20}px`;
    floatEl.style.top = `${y - 20}px`;
    document.body.appendChild(floatEl);
    setTimeout(() => floatEl.remove(), 800);
}

// --- CARTÕES (função comum) ---
function makeCard({ title, tag, tagId, desc, descId, cost, costId, btnId, btnText, className = 'upgrade-card', extra = '' }) {
    const card = document.createElement('div');
    card.className = className;
    card.innerHTML = `
        <div class="card-header-row">
            <span class="card-title"></span>
            ${tag !== undefined ? `<span class="count-tag" ${tagId ? `id="${tagId}"` : ''}></span>` : ''}
        </div>
        <span class="card-desc" ${descId ? `id="${descId}"` : ''}></span>
        ${extra}
        <div class="card-footer-row">
            <span class="cost-tag" ${costId ? `id="${costId}"` : ''}></span>
            <button class="btn-buy-action" id="${btnId}"></button>
        </div>`;
    card.querySelector('.card-title').textContent = title;
    if (tag !== undefined) card.querySelector('.count-tag').textContent = tag;
    card.querySelector('.card-desc').textContent = desc;
    card.querySelector('.cost-tag').textContent = cost;
    card.querySelector('.btn-buy-action').textContent = btnText;
    return card;
}

// --- EQUIPAMENTO ---
function upgradeDesc(i) {
    const tr = t();
    const up = gameState.upgrades[i];
    const unit = UPGRADES[i].vpc ? tr.perClick : tr.perSec;
    const gains = upgradeGain(i, up.count);
    return `${tr.upgrades[i].desc} · ${gains > 0 ? `${tr.current}: +${formatNumber(gains)} ${unit}` : tr.notBought}`;
}

function buildUpgradesDOM() {
    const listEl = $('upgrades-list');
    listEl.innerHTML = '';
    const tr = t();
    gameState.upgrades.forEach((up, i) => {
        const card = makeCard({
            title: tr.upgrades[i].name, tag: `${tr.level} ${up.count}`, tagId: `up-count-${i}`,
            desc: upgradeDesc(i), descId: `up-desc-${i}`,
            cost: `👁️ ${formatNumber(up.cost)}`, costId: `up-cost-${i}`,
            btnId: `up-btn-${i}`, btnText: tr.buyBtnText
        });
        listEl.appendChild(card);
        $(`up-btn-${i}`).onclick = () => buyUpgrade(i);
    });
}

function updateUpgradeButtonsState() {
    const tr = t();
    gameState.upgrades.forEach((up, i) => {
        const btn = $(`up-btn-${i}`);
        if (btn) btn.disabled = gameState.views < up.cost;
        setTxt(`up-cost-${i}`, `👁️ ${formatNumber(up.cost)}`);
        setTxt(`up-count-${i}`, `${tr.level} ${up.count}`);
    });
}

function buyUpgrade(i) {
    const up = gameState.upgrades[i];
    if (gameState.views < up.cost) return;
    gameState.views -= up.cost;
    up.count++;
    up.cost = Math.floor(up.cost * 1.25);
    recalculateStats();
    playBuySFX();
    setTxt(`up-desc-${i}`, upgradeDesc(i));
    checkAchievements();
    updateUI();
    saveGame();
}

// --- EVENTOS & COLABS ---
function eventMaxMult(id) {
    const stories = t().eventStories[id] || [];
    let max = 1;
    stories.forEach(s => s.choices.forEach(c => { if (c.mult > max) max = c.mult; }));
    return max;
}

function buildEventsDOM() {
    const listEl = $('events-list');
    listEl.innerHTML = '';
    const tr = t();
    gameState.events.forEach((ev, i) => {
        const conf = EVENTS[i];
        const bonus = `${tr.bonusUpTo} +${formatNumber(conf.baseSubBonus * eventMaxMult(conf.id))} ${tr.subsShort}`;
        const card = makeCard({
            className: 'event-card',
            title: tr.events[i].name, tag: `x${ev.count}`, tagId: `ev-count-${i}`,
            desc: tr.events[i].desc,
            extra: `<span class="event-bonus">${bonus}</span>`,
            cost: `👁️ ${formatNumber(ev.cost)}`, costId: `ev-cost-${i}`,
            btnId: `ev-btn-${i}`, btnText: tr.participateText
        });
        listEl.appendChild(card);
        $(`ev-btn-${i}`).onclick = () => launchEvent(i);
    });
}

function updateEventButtonsState() {
    gameState.events.forEach((ev, i) => {
        const btn = $(`ev-btn-${i}`);
        if (btn) btn.disabled = gameState.views < ev.cost;
        setTxt(`ev-cost-${i}`, `👁️ ${formatNumber(ev.cost)}`);
        setTxt(`ev-count-${i}`, `x${ev.count}`);
    });
}

function launchEvent(i) {
    const ev = gameState.events[i];
    const conf = EVENTS[i];
    if (gameState.views < ev.cost || isModalOpen()) return;
    gameState.views -= ev.cost;
    ev.count++;
    ev.cost = Math.floor(ev.cost * 1.35);

    const story = pickStory(t().eventStories[conf.id], 'ev-' + conf.id);
    openStory(story, (outcome) => {
        const subs = Math.floor(conf.baseSubBonus * (outcome.mult || 1));
        gameState.bonusSubscribers += subs;
        addNewsItem(fill(t().newsEvent, { title: story.title, subs: '+' + formatNumber(subs) }));
        return { subs };
    });
}

// --- VIDA PESSOAL ---
function buildLifeDOM() {
    const tr = t();
    const housesEl = $('houses-list');
    housesEl.innerHTML = '';
    HOUSES.forEach((h, i) => {
        housesEl.appendChild(makeCard({
            title: tr.houses[i].name, desc: tr.houseEffects[i],
            cost: formatMoney(h.cost), btnId: `house-btn-${i}`, btnText: tr.buyBtnText
        }));
        $(`house-btn-${i}`).onclick = () => buyHouse(i);
    });

    const carsEl = $('cars-list');
    carsEl.innerHTML = '';
    CARS.forEach((c, i) => {
        carsEl.appendChild(makeCard({
            title: tr.cars[i], desc: fill(tr.carDesc, { subs: formatNumber(c.subs) }),
            cost: formatMoney(c.cost), btnId: `car-btn-${i}`, btnText: tr.buyBtnText
        }));
        $(`car-btn-${i}`).onclick = () => buyCar(i);
    });

    const socialEl = $('social-list');
    socialEl.innerHTML = '';
    LIFESTYLE.forEach((s, i) => {
        socialEl.appendChild(makeCard({
            title: tr.lifestyle[i].name, tag: `x${gameState.lifestyle[i]}`, tagId: `social-count-${i}`,
            desc: tr.lifestyle[i].desc,
            cost: formatMoney(s.cost), btnId: `social-btn-${i}`, btnText: tr.joinText
        }));
        $(`social-btn-${i}`).onclick = () => launchSocial(i);
    });
}

function setOwnedButton(btn, owned, cost) {
    if (!btn) return;
    const tr = t();
    const text = owned ? tr.ownedText : tr.buyBtnText;
    if (btn.textContent !== text) btn.textContent = text;
    btn.classList.toggle('owned', owned);
    btn.disabled = owned || gameState.money < cost;
}

function updateLifeButtonsState() {
    HOUSES.forEach((h, i) => setOwnedButton($(`house-btn-${i}`), gameState.houses[i], h.cost));
    CARS.forEach((c, i) => setOwnedButton($(`car-btn-${i}`), gameState.cars[i], c.cost));
    LIFESTYLE.forEach((s, i) => {
        const btn = $(`social-btn-${i}`);
        if (btn) btn.disabled = gameState.money < s.cost;
        setTxt(`social-count-${i}`, `x${gameState.lifestyle[i]}`);
    });
}

function buyHouse(i) {
    if (gameState.houses[i] || gameState.money < HOUSES[i].cost) return;
    gameState.money -= HOUSES[i].cost;
    gameState.houses[i] = true;
    recalculateStats();
    playBuySFX();
    addNewsItem(fill(t().newsHouse, { item: t().houses[i].name }));
    checkAchievements();
    updateUI();
    saveGame();
}

function buyCar(i) {
    if (gameState.cars[i] || gameState.money < CARS[i].cost) return;
    gameState.money -= CARS[i].cost;
    gameState.cars[i] = true;
    gameState.bonusSubscribers += CARS[i].subs;
    playBuySFX();
    addNewsItem(fill(t().newsCar, { item: t().cars[i], subs: formatNumber(CARS[i].subs) }));
    checkAchievements();
    updateUI();
    saveGame();
}

function launchSocial(i) {
    if (gameState.money < LIFESTYLE[i].cost || isModalOpen()) return;
    gameState.money -= LIFESTYLE[i].cost;
    gameState.lifestyle[i]++;
    const story = pickStory(t().socialStories[i], 'social-' + i);
    openStory(story, (outcome) => {
        const gains = applyFlatGains(outcome);
        addNewsItem(`❤️ ${story.title}: ${signed(gains.subs, formatNumber)} ${t().subsShort}`);
        return gains;
    });
}

// --- LOJA DE MERCH ---
function buildMerchDOM() {
    const listEl = $('merch-list');
    listEl.innerHTML = '';
    const tr = t();
    MERCH.forEach((m, i) => {
        listEl.appendChild(makeCard({
            title: tr.merch[i].name, tag: `${tr.level} ${gameState.merch[i]}`, tagId: `merch-count-${i}`,
            desc: fill(tr.merchDesc, { money: formatMoney(m.income) }),
            cost: formatMoney(m.cost), btnId: `merch-btn-${i}`, btnText: tr.buyBtnText
        }));
        $(`merch-btn-${i}`).onclick = () => buyMerch(i);
    });
}

function updateMerchButtonsState() {
    const tr = t();
    MERCH.forEach((m, i) => {
        const btn = $(`merch-btn-${i}`);
        if (btn) btn.disabled = gameState.money < m.cost;
        setTxt(`merch-count-${i}`, `${tr.level} ${gameState.merch[i]}`);
    });
}

function buyMerch(i) {
    if (gameState.money < MERCH[i].cost) return;
    gameState.money -= MERCH[i].cost;
    gameState.merch[i]++;
    recalculateStats();
    playBuySFX();
    if (gameState.merch[i] === 1) addNewsItem(fill(t().newsMerch, { item: t().merch[i].name }));
    checkAchievements();
    updateUI();
    saveGame();
}

// --- MARKETING ---
function buildMarketingDOM() {
    const listEl = $('marketing-list');
    listEl.innerHTML = '';
    const tr = t();
    MARKETING.forEach((m, i) => {
        listEl.appendChild(makeCard({
            title: tr.marketing[i].name,
            desc: fill(tr.marketingDesc, { mult: m.mult, secs: m.secs }),
            cost: formatMoney(m.cost), btnId: `marketing-btn-${i}`, btnText: tr.launchCampaign
        }));
        $(`marketing-btn-${i}`).onclick = () => triggerMarketing(i);
    });
}

function updateMarketingButtonsState() {
    MARKETING.forEach((m, i) => {
        const btn = $(`marketing-btn-${i}`);
        if (btn) btn.disabled = gameState.money < m.cost;
    });
}

function triggerMarketing(i) {
    const m = MARKETING[i];
    if (gameState.money < m.cost) return;
    gameState.money -= m.cost;
    gameState.stats.marketing++;
    addBoost('marketing', m.mult, m.secs);
    playBuySFX();
    addNewsItem(fill(t().newsMarketing, { item: t().marketing[i].name }));
    checkAchievements();
    updateUI();
    saveGame();
}

function rebuildAllDOMs() {
    buildUpgradesDOM();
    buildEventsDOM();
    buildLifeDOM();
    buildMerchDOM();
    buildMarketingDOM();
}

// --- SEPARADORES (Eventos / Conquistas) ---
function selectTab(name) {
    ['events', 'achievements'].forEach(n => {
        $(`tab-${n}-btn`).classList.toggle('active', n === name);
        $(`tab-${n}-content`).classList.toggle('active', n === name);
    });
}
$('tab-events-btn').addEventListener('click', () => selectTab('events'));
$('tab-achievements-btn').addEventListener('click', () => selectTab('achievements'));

// --- CICLO PRINCIPAL ---
let lastTick = Date.now();
setInterval(() => {
    const now = Date.now();
    const dt = Math.min(1, (now - lastTick) / 1000); // segundos desde o último ciclo
    lastTick = now;
    if (derived.viewsPerSecond > 0) addViews(derived.viewsPerSecond * dt * getMultiplier());
    if (derived.moneyPerSecond > 0) gameState.money += derived.moneyPerSecond * dt;
    updateUI();
}, 100);

setInterval(() => {
    checkAchievements();
    updateAchievementsView();
}, 1000);

// Guardar automaticamente a cada 20 segundos e ao fechar a página
setInterval(() => saveGame(), 20000);
window.addEventListener('beforeunload', () => saveGame());

// --- IDIOMA ---
function setLanguage(lang) {
    if (!I18N[lang]) return;
    gameState.lang = lang;
    applyLanguage();
    saveGame();
}
$('lang-select').addEventListener('change', (e) => setLanguage(e.target.value));
document.querySelectorAll('[data-login-lang]').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.loginLang));
});

// --- PERFIL ---
$('setup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const p = gameState.userProfile;
    p.name = $('input-name').value.trim().slice(0, 20) || 'Streamer';
    p.gender = $('input-gender').value;
    p.age = Math.min(99, Math.max(10, parseInt($('input-age').value, 10) || 20));
    p.category = $('input-category').value;
    closeModal('setup-modal');
    updateSetupMode();
    applyLanguage();
    saveGame(true);
});

$('edit-profile-btn').addEventListener('click', () => {
    const p = gameState.userProfile;
    $('input-name').value = p.name || '';
    $('input-gender').value = p.gender || 'Masculino';
    $('input-age').value = p.age || 20;
    $('input-category').value = p.category || 'Games';
    updateSetupMode();
    $('setup-modal').classList.remove('hidden');
});

// --- BOTÕES DO RODAPÉ ---
$('save-btn').addEventListener('click', () => {
    saveGame(true);
    showToast(t().toastInfo, t().savedAlert, '💾');
});

$('reset-btn').addEventListener('click', () => {
    if (!confirm(t().confirmReset)) return;
    try {
        localStorage.removeItem(SAVE_KEY);
        localStorage.removeItem(OLD_SAVE_KEY);
    } catch (e) {}
    resetting = true; // impede que o jogo volte a guardar antes de recarregar
    location.reload();
});

$('sound-btn').addEventListener('click', () => {
    gameState.soundEnabled = !gameState.soundEnabled;
    updateUI();
    saveGame();
});

$('music-btn').addEventListener('click', () => {
    wakeAudio();
    gameState.musicEnabled = !gameState.musicEnabled;
    updateUI();
    saveGame();
});

// --- ARRANQUE ---
loadGame();
if (!gameState.userProfile.name) $('setup-modal').classList.remove('hidden');
lastRenderedRank = -1;
applyLanguage();
switchLocation(gameState.currentLocation || 'studio');
checkAchievements();
scheduleRandomEvent();
