/* ═══════════════════════════════════════════════════════════════
   RECIPE IS EVERYTHING  |  recipe.js  — Full Rewrite
═══════════════════════════════════════════════════════════════ */
'use strict';

const $  = id  => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

/* ─────────────── RECIPE DATA ─────────────── */
const RECIPES = [
  {id:1,title:'Spaghetti Carbonara',desc:'A Roman classic — silky egg-and-cheese sauce with crispy guanciale. No cream needed.',category:'dinner',cuisine:'Italian',prepTime:15,cookTime:20,servings:4,difficulty:'Medium',tags:['pasta','italian'],vegan:false,quick:true,img:'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&q=80',ingredients:[{amount:'400g',name:'spaghetti'},{amount:'150g',name:'guanciale or pancetta'},{amount:'4 large',name:'eggs'},{amount:'100g',name:'Pecorino Romano, grated'},{amount:'50g',name:'Parmesan, grated'},{amount:'to taste',name:'black pepper'},{amount:'1 tsp',name:'salt (for pasta water)'}],steps:['Bring a large pot of salted water to boil. Cook spaghetti until al dente.','Fry guanciale in a cold pan until crispy. Remove from heat.','Whisk eggs, Pecorino, and Parmesan together with generous black pepper.','Reserve 1 cup pasta water before draining. Drain spaghetti.','Add hot pasta to pan with guanciale off heat. Toss quickly.','Add egg mixture and a splash of pasta water. Toss rapidly to create a creamy sauce.','Serve immediately with extra Pecorino and black pepper.']},
  {id:2,title:'Avocado Toast',desc:'Creamy smashed avocado on toasted sourdough with lemon and chilli flakes.',category:'breakfast',cuisine:'Modern',prepTime:5,cookTime:5,servings:2,difficulty:'Easy',tags:['avocado','vegan'],vegan:true,quick:true,img:'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=600&q=80',ingredients:[{amount:'2 slices',name:'sourdough bread'},{amount:'2 ripe',name:'avocados'},{amount:'1',name:'lemon, juiced'},{amount:'1/4 tsp',name:'chilli flakes'},{amount:'to taste',name:'salt & pepper'}],steps:['Toast sourdough slices until golden and crispy.','Halve avocados, remove pit, scoop flesh into a bowl.','Add lemon juice, salt, and pepper. Mash to your texture.','Spread generously over toast.','Top with chilli flakes and serve.']},
  {id:3,title:'Chocolate Lava Cake',desc:'Individual molten chocolate cakes with a warm gooey centre — ready in 20 minutes.',category:'dessert',cuisine:'French',prepTime:10,cookTime:12,servings:4,difficulty:'Medium',tags:['chocolate','dessert'],vegan:false,quick:true,img:'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&q=80',ingredients:[{amount:'200g',name:'dark chocolate (70%+)'},{amount:'100g',name:'unsalted butter'},{amount:'4',name:'eggs + 4 egg yolks'},{amount:'100g',name:'caster sugar'},{amount:'50g',name:'plain flour'},{amount:'pinch',name:'salt'},{amount:'for dusting',name:'cocoa powder'}],steps:['Preheat oven to 200°C. Butter 4 ramekins and dust with cocoa.','Melt chocolate and butter over a bain-marie until smooth.','Whisk eggs, yolks, and sugar until pale and thick.','Fold chocolate mixture into egg mixture gently.','Sift in flour and salt; fold until just combined.','Divide into ramekins. Refrigerate until ready to bake.','Bake 10–12 minutes — edges set, centre still jiggles. Invert and serve immediately.']},
  {id:4,title:'Thai Green Curry',desc:'Fragrant coconut milk curry with lemongrass, kaffir lime, and Thai basil.',category:'dinner',cuisine:'Thai',prepTime:20,cookTime:25,servings:4,difficulty:'Medium',tags:['curry','thai'],vegan:false,quick:false,img:'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80',ingredients:[{amount:'2 tbsp',name:'green curry paste'},{amount:'400ml',name:'coconut milk'},{amount:'500g',name:'chicken thigh, sliced'},{amount:'1',name:'zucchini, sliced'},{amount:'1 cup',name:'Thai basil leaves'},{amount:'2',name:'kaffir lime leaves'},{amount:'1 stalk',name:'lemongrass, bruised'},{amount:'2 tbsp',name:'fish sauce'},{amount:'1 tsp',name:'palm sugar'}],steps:['Heat oil in a wok. Fry curry paste for 2 minutes until fragrant.','Add coconut milk and bring to a gentle simmer.','Add lime leaves and lemongrass. Simmer 5 minutes.','Add chicken and cook through, about 8–10 minutes.','Add zucchini and cook 3 more minutes.','Season with fish sauce and palm sugar.','Remove lemongrass. Stir in Thai basil. Serve with jasmine rice.']},
  {id:5,title:'Shakshuka',desc:'Eggs poached in spiced tomato and pepper sauce — the ultimate brunch dish.',category:'breakfast',cuisine:'Middle Eastern',prepTime:10,cookTime:20,servings:3,difficulty:'Easy',tags:['eggs','tomato'],vegan:false,quick:true,img:'https://images.unsplash.com/photo-1551183053-bf91798d047a?w=600&q=80',ingredients:[{amount:'2 tbsp',name:'olive oil'},{amount:'1',name:'onion, diced'},{amount:'1',name:'red bell pepper, diced'},{amount:'3 cloves',name:'garlic, minced'},{amount:'1 tsp',name:'cumin'},{amount:'1 tsp',name:'paprika'},{amount:'400g',name:'canned crushed tomatoes'},{amount:'5-6',name:'eggs'},{amount:'handful',name:'fresh parsley or cilantro'}],steps:['Heat olive oil in a wide skillet over medium heat.','Sauté onion and pepper until softened, about 5 minutes.','Add garlic, cumin, and paprika. Cook 1 minute until fragrant.','Pour in crushed tomatoes. Simmer 10 minutes, season with salt.','Make wells in the sauce. Crack eggs into each well.','Cover and cook until whites are set but yolks still runny, 5–7 min.','Garnish with fresh herbs. Serve with crusty bread.']},
  {id:6,title:'Classic Beef Burger',desc:'Juicy smash-style beef patty with cheddar, caramelised onions, and secret sauce.',category:'lunch',cuisine:'American',prepTime:15,cookTime:15,servings:4,difficulty:'Easy',tags:['beef','burger'],vegan:false,quick:true,img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',ingredients:[{amount:'600g',name:'80/20 ground beef'},{amount:'4',name:'brioche buns'},{amount:'4 slices',name:'cheddar cheese'},{amount:'2',name:'onions, thinly sliced'},{amount:'1 cup',name:'shredded iceberg lettuce'},{amount:'2 tbsp',name:'mayonnaise'},{amount:'1 tbsp',name:'ketchup'},{amount:'1 tsp',name:'mustard'}],steps:['Caramelise onions in butter over low heat for 25–30 minutes.','Mix mayo, ketchup, and mustard for the secret sauce. Refrigerate.','Divide beef into 4 balls. Season with salt and pepper.','Heat cast iron skillet very high. Place ball, smash flat.','Cook 2 minutes, flip, immediately add cheese.','Toast buns cut-side down in the pan.','Assemble: sauce, lettuce, patty, caramelised onions.']},
  {id:7,title:'Mango Sticky Rice',desc:'Sweet glutinous rice with fresh ripe mango and coconut cream.',category:'dessert',cuisine:'Thai',prepTime:10,cookTime:30,servings:4,difficulty:'Easy',tags:['mango','vegan'],vegan:true,quick:false,img:'https://images.unsplash.com/photo-1563379091339-03246963d116?w=600&q=80',ingredients:[{amount:'1.5 cups',name:'glutinous rice'},{amount:'400ml',name:'coconut milk'},{amount:'3 tbsp',name:'sugar'},{amount:'1/2 tsp',name:'salt'},{amount:'2 large',name:'ripe mangoes, sliced'},{amount:'1 tbsp',name:'toasted sesame seeds'}],steps:['Soak glutinous rice in water for at least 1 hour, then drain.','Steam rice 20–25 minutes until translucent and cooked through.','Warm coconut milk with sugar and salt until dissolved.','Stir 3/4 of coconut sauce into hot rice. Cover and rest 10 min.','Slice mangoes into fans or chunks.','Serve rice alongside mango. Drizzle remaining coconut sauce on top.','Garnish with sesame seeds.']},
  {id:8,title:'Caprese Salad',desc:'Fresh mozzarella, vine tomatoes, and basil with extra virgin olive oil.',category:'snack',cuisine:'Italian',prepTime:10,cookTime:0,servings:2,difficulty:'Easy',tags:['salad','vegan-option'],vegan:false,quick:true,img:'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=600&q=80',ingredients:[{amount:'250g',name:'fresh mozzarella'},{amount:'3 large',name:'vine tomatoes'},{amount:'1 bunch',name:'fresh basil leaves'},{amount:'3 tbsp',name:'extra virgin olive oil'},{amount:'1 tbsp',name:'balsamic glaze'},{amount:'to taste',name:'flaky sea salt & pepper'}],steps:['Slice mozzarella and tomatoes into 1cm thick rounds.','Alternate slices of tomato and mozzarella on a serving plate.','Tuck fresh basil leaves between each slice.','Drizzle generously with extra virgin olive oil.','Finish with balsamic glaze, flaky sea salt, and cracked pepper.','Serve immediately at room temperature.']},
  {id:9,title:'Mushroom Risotto',desc:'Creamy arborio rice slowly cooked with wild mushrooms, white wine, and Parmesan.',category:'dinner',cuisine:'Italian',prepTime:15,cookTime:35,servings:4,difficulty:'Hard',tags:['risotto','mushroom'],vegan:false,quick:false,img:'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80',ingredients:[{amount:'300g',name:'arborio rice'},{amount:'400g',name:'mixed wild mushrooms'},{amount:'1L',name:'warm vegetable stock'},{amount:'150ml',name:'dry white wine'},{amount:'1',name:'onion, finely diced'},{amount:'3 cloves',name:'garlic, minced'},{amount:'80g',name:'Parmesan, grated'},{amount:'40g',name:'cold butter, cubed'},{amount:'2 tbsp',name:'fresh thyme leaves'}],steps:['Sauté mushrooms in butter until golden and fragrant. Set aside.','In same pan, soften onion in olive oil 5 minutes. Add garlic.','Add arborio rice and toast for 2 minutes.','Pour in white wine and stir until absorbed.','Add warm stock one ladle at a time, stirring constantly.','Continue about 18–20 minutes until rice is al dente and creamy.','Fold in mushrooms, butter, and Parmesan. Season and serve.']},
  {id:10,title:'Banana Pancakes',desc:'Light and fluffy two-ingredient banana pancakes — naturally sweet and gluten-free.',category:'breakfast',cuisine:'Modern',prepTime:5,cookTime:10,servings:2,difficulty:'Easy',tags:['pancakes','banana','vegan'],vegan:true,quick:true,img:'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600&q=80',ingredients:[{amount:'2 large',name:'ripe bananas'},{amount:'2',name:'eggs (or flax eggs for vegan)'},{amount:'pinch',name:'cinnamon'},{amount:'to serve',name:'maple syrup, berries, or yoghurt'}],steps:['Mash bananas in a bowl until smooth.','Whisk in eggs until fully combined.','Add a pinch of cinnamon if desired.','Heat non-stick pan over medium-low heat with a little oil.','Pour small rounds of batter (about 2 tbsp each). Cook 2 min per side.','Serve stacked with maple syrup and fresh berries.']},
  {id:11,title:'Chicken Tikka Masala',desc:'Tender marinated chicken in a rich smoky tomato-cream sauce.',category:'dinner',cuisine:'Indian',prepTime:30,cookTime:40,servings:4,difficulty:'Medium',tags:['indian','curry','chicken'],vegan:false,quick:false,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',ingredients:[{amount:'600g',name:'chicken breast, cubed'},{amount:'200ml',name:'yoghurt (for marinade)'},{amount:'2 tbsp',name:'tikka masala paste'},{amount:'1',name:'onion, finely diced'},{amount:'400g',name:'canned tomatoes, pureed'},{amount:'150ml',name:'heavy cream'},{amount:'2 tsp',name:'garam masala'},{amount:'1 tsp',name:'turmeric'}],steps:['Marinate chicken in yoghurt and tikka paste for at least 2 hours.','Grill or pan-fry chicken until charred. Set aside.','Fry onion until golden. Add tikka paste and spices for 2 minutes.','Add pureed tomatoes and simmer 15 minutes.','Stir in cream and cooked chicken. Simmer 10 more minutes.','Season and garnish with coriander. Serve with naan or basmati rice.']},
  {id:12,title:'Hummus & Pita',desc:'Silky-smooth chickpea dip from scratch with tahini, lemon, and garlic.',category:'snack',cuisine:'Middle Eastern',prepTime:15,cookTime:0,servings:6,difficulty:'Easy',tags:['vegan','dip'],vegan:true,quick:true,img:'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=600&q=80',ingredients:[{amount:'400g',name:'canned chickpeas, drained'},{amount:'3 tbsp',name:'tahini'},{amount:'2 tbsp',name:'lemon juice'},{amount:'1 clove',name:'garlic'},{amount:'3 tbsp',name:'extra virgin olive oil'},{amount:'2–3 tbsp',name:'ice cold water'},{amount:'to serve',name:'paprika, olive oil, pita bread'}],steps:['Reserve a few chickpeas for garnish. Peel skins for extra smoothness.','Blend chickpeas, tahini, garlic, and lemon juice until smooth.','Add ice cold water tablespoon by tablespoon until silky consistency.','Season with salt. Blend 3–4 minutes for ultra-smooth texture.','Spread into a bowl. Top with olive oil, paprika, and reserved chickpeas.','Serve with warm pita bread or vegetable crudités.']}
];

/* ─────────────── STATE ─────────────── */
let savedIds    = JSON.parse(localStorage.getItem('rie_saved') || '[]');
let builtList   = JSON.parse(localStorage.getItem('rie_built') || '[]');
let activeFilter= 'all';
let searchQ     = '';
let isDark      = false;
let resizeTimer = null;
// Timer state
let timerInterval  = null;
let timerRemaining = 0;
let timerTotal     = 0;
let timerRunning   = false;
let timerPaused    = false;
let timerLabel     = '';
let multiTimers    = [];
let mtIdCounter    = 1000;
// Builder state
let bIngredients = [];
let bSteps       = [];
// Video state
let vidMuted     = true;
let vidPlaying   = false;

/* ─────────────── HELPERS ─────────────── */
let toastTmr;
function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTmr);
  toastTmr = setTimeout(() => t.classList.remove('show'), 2800);
}
function fmtTime(s) {
  const h  = Math.floor(s/3600);
  const m  = Math.floor((s%3600)/60);
  const sc = s%60;
  if (h>0) return `${h}:${String(m).padStart(2,'0')}:${String(sc).padStart(2,'0')}`;
  return `${String(m).padStart(2,'0')}:${String(sc).padStart(2,'0')}`;
}
function savePersist() {
  localStorage.setItem('rie_saved', JSON.stringify(savedIds));
  localStorage.setItem('rie_built', JSON.stringify(builtList));
}

/* ─────────────── PRELOADER ─────────────── */
const PRE_STEPS = [
  'Heating the pan…','Slicing the ingredients…',
  'Tasting the sauce…','Plating the dish…',
  'Lighting the candles…','Your table is ready ✨'
];

function runPreloader() {
  document.body.classList.add('loading');
  const fill = $('pre-fill');
  const pct  = $('pre-pct');
  const step = $('pre-step');
  let tick = 0, stepIdx = 0;
  const ticks = 3000 / 38;

  const tmr = setInterval(() => {
    tick++;
    const t = tick/ticks;
    const ease = t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
    const p = Math.min(100, Math.round(ease*100));
    if (fill) fill.style.width = p+'%';
    if (pct)  pct.textContent  = p+'%';
    const si = Math.floor((p/100)*(PRE_STEPS.length-1));
    if (si !== stepIdx && step) {
      stepIdx = si;
      step.style.opacity = '0';
      setTimeout(() => { if(step){step.textContent=PRE_STEPS[stepIdx];step.style.opacity='1';} }, 170);
    }
    if (tick >= ticks) { clearInterval(tmr); setTimeout(dismissPreloader, 440); }
  }, 38);

  window.addEventListener('load', () => {
    setTimeout(() => {
      if (!$('preloader').classList.contains('gone')) {
        clearInterval(tmr);
        if(fill) fill.style.width='100%';
        if(pct)  pct.textContent='100%';
        setTimeout(dismissPreloader, 380);
      }
    }, 2000);
  });
}

function dismissPreloader() {
  const el = $('preloader');
  if (!el) return;
  el.classList.add('gone');
  document.body.classList.remove('loading');
  // Show hero content NOW with transition
  const hc = $('hero-text');
  if (hc) setTimeout(() => hc.classList.add('visible'), 100);
  setTimeout(initApp, 300);
}

/* ─────────────── HUD ─────────────── */
function updateHUD() {
  const w = window.innerWidth;
  const bp = $('hud-bp');
  const label = $('hud-bp-label');
  const size  = $('hud-bp-size');
  const icon  = $('hud-bp-icon');
  if (size)  size.textContent  = w+'px';
  if (w<=640)  { if(label) label.textContent='Mobile';  if(icon) icon.textContent='📱'; if(bp) bp.className='mobile';  }
  else if(w<=1120){ if(label) label.textContent='Tablet';  if(icon) icon.textContent='📟'; if(bp) bp.className='tablet';  }
  else         { if(label) label.textContent='Desktop'; if(icon) icon.textContent='🖥️'; if(bp) bp.className='desktop'; }
}

function updateScrollHUD() {
  const s    = window.scrollY;
  const maxS = document.body.scrollHeight - window.innerHeight;
  const pct  = maxS>0 ? Math.round((s/maxS)*100) : 0;
  const sb   = $('scroll-bar');
  if (sb) sb.style.width = pct+'%';
  const sp = $('hud-scroll-pct');
  if (sp) sp.textContent = pct+'%';
  const nav = $('main-nav');
  if (nav) nav.classList.toggle('scrolled', s>60);

  // Section + dot nav
  let cur = 'Home';
  $$('[data-section]').forEach(sec => {
    if (s >= sec.offsetTop - window.innerHeight*.4) cur = sec.getAttribute('data-section');
  });
  const sn = $('hud-section-name');
  if (sn) sn.textContent = cur;
  $$('.dot').forEach(d => d.classList.toggle('active', d.getAttribute('data-label')===cur));

  // ── Footer incoming indicator at 90%+ scroll ──
  const fi     = $('footer-incoming');
  const fiFill = $('fi-fill');
  if (fi) {
    if (pct >= 90) {
      fi.classList.remove('hidden');
      // small delay then show
      requestAnimationFrame(() => fi.classList.add('show'));
      // fill bar: 90%=0, 100%=100%
      const barPct = Math.min(100, Math.round((pct - 90) / 10 * 100));
      if (fiFill) fiFill.style.width = barPct + '%';
    } else {
      fi.classList.remove('show');
      if (fiFill) fiFill.style.width = '0%';
    }
  }
}

function updateSavedCountHUD() {
  const el = $('hud-saved-count');
  if (el) el.textContent = (savedIds.length+builtList.length)+' saved';
}

/* ─────────────── PARALLAX ─────────────── */
function doParallax() {
  const s  = window.scrollY;
  const hc = $('hero-text');
  if (hc && hc.classList.contains('visible')) {
    hc.style.transform = `translateY(${s*.16}px)`;
    hc.style.opacity   = Math.max(0, 1 - s/520);
  }
}

/* ─────────────── COOKING VIDEO PLAYER (YouTube IFrame API) ─────────────── */

// YouTube video ID extracted from https://youtu.be/pq3Otf0zbdk
const YT_VIDEO_ID = 'pq3Otf0zbdk';

let ytPlayer      = null;   // YT.Player instance
let ytReady       = false;  // API + player ready
let seekInterval  = null;   // interval for seek bar polling
let currentVolume = 100;    // track volume (0–100)
let isMutedYT     = false;

// Called by YouTube IFrame API when script loads
window.onYouTubeIframeAPIReady = function () {
  ytPlayer = new YT.Player('yt-player', {
    videoId: YT_VIDEO_ID,
    playerVars: {
      autoplay:       0,
      controls:       0,     // hide native YT controls — we use our own
      rel:            0,     // no related videos
      modestbranding: 1,
      fs:             0,     // disable native fullscreen button
      iv_load_policy: 3,     // no annotations
      cc_load_policy: 0,
      disablekb:      1,     // disable YT keyboard shortcuts (we handle our own)
      enablejsapi:    1,
      origin:         window.location.origin || 'http://localhost'
    },
    events: {
      onReady:       onPlayerReady,
      onStateChange: onPlayerStateChange,
      onError:       onPlayerError
    }
  });
};

function onPlayerReady(event) {
  ytReady = true;

  // Hide loading spinner
  const loader = $('vid-loading');
  if (loader) { loader.classList.add('gone'); setTimeout(() => loader.style.display='none', 600); }

  // Init volume UI at 100%
  currentVolume = 100;
  isMutedYT     = false;
  updateYTVolUI(100, false);

  // Mark as paused initially
  const wrap = $('vid-wrap');
  if (wrap) wrap.classList.add('paused');

  updateYTBadge('paused');
  bindYTControls();
  startSeekPoller();
}

function onPlayerStateChange(event) {
  const wrap = $('vid-wrap');
  const btn  = $('vid-play-btn');
  const endedOvl = $('vid-ended');

  switch (event.data) {
    case YT.PlayerState.PLAYING:
      vidPlaying = true;
      if (wrap) wrap.classList.remove('paused');
      if (btn)  btn.textContent = '⏸';
      if (endedOvl) endedOvl.classList.add('hidden');
      updateYTBadge('playing');
      break;

    case YT.PlayerState.PAUSED:
      vidPlaying = false;
      if (wrap) wrap.classList.add('paused');
      if (btn)  btn.textContent = '▶';
      updateYTBadge('paused');
      break;

    case YT.PlayerState.ENDED:
      vidPlaying = false;
      if (wrap) wrap.classList.add('paused');
      if (btn)  btn.textContent = '▶';
      if (endedOvl) endedOvl.classList.remove('hidden');
      updateYTBadge('ended');
      // Reset seek bar
      const sf = $('vid-seek-fill');
      const si = $('vid-seek');
      if (sf) sf.style.width = '100%';
      if (si) si.value       = 100;
      showToast('⏹ Video ended');
      break;

    case YT.PlayerState.BUFFERING:
      updateYTBadge('buffering');
      break;
  }
}

function onPlayerError(event) {
  showToast('⚠ Video error — try refreshing');
  const loader = $('vid-loading');
  if (loader) { loader.classList.remove('gone'); loader.style.display=''; const t=loader.querySelector('.vid-loading-text'); if(t) t.textContent='Video unavailable'; }
}

/* ── Status badge updater ── */
function updateYTBadge(state) {
  const vbState = $('vb-state');
  const hudVid  = $('hud-vid-status');
  const vbEnded = $('vb-ended');
  if (!vbState) return;

  const map = {
    playing:   { text:'▶ Playing',   cls:'vid-badge vid-badge-state playing',   hud:'▶ Playing'   },
    paused:    { text:'⏸ Paused',    cls:'vid-badge vid-badge-state paused',    hud:'⏸ Paused'    },
    ended:     { text:'⏹ Ended',     cls:'vid-badge vid-badge-state',           hud:'⏹ Ended'     },
    buffering: { text:'⏳ Buffering', cls:'vid-badge vid-badge-state paused',    hud:'⏳ Buffering' },
  };

  const m = map[state] || map.paused;
  vbState.textContent = m.text;
  vbState.className   = m.cls;
  if (hudVid) hudVid.textContent = m.hud;
  if (vbEnded) vbEnded.classList.toggle('hidden', state !== 'ended');
}

/* ── Volume UI ── */
function updateYTVolUI(vol, muted) {
  const pct = muted ? 0 : vol;
  const vf  = $('vid-vol-fill');
  const vr  = $('vid-vol-range');
  const vp  = $('vid-vol-pct');
  const mb  = $('vid-mute-btn');
  const vbV = $('vb-vol');
  if (vf)  vf.style.width   = pct + '%';
  if (vr)  vr.value          = pct;
  if (vp)  vp.textContent    = pct + '%';
  if (mb)  mb.textContent    = muted ? '🔇' : (vol > 50 ? '🔊' : '🔉');
  if (vbV) vbV.textContent   = muted ? '🔇 Muted' : '🔊 ' + vol + '%';
}

/* ── Seek bar poller (YT doesn't fire timeupdate) ── */
function startSeekPoller() {
  if (seekInterval) clearInterval(seekInterval);
  seekInterval = setInterval(() => {
    if (!ytReady || !ytPlayer || typeof ytPlayer.getCurrentTime !== 'function') return;
    try {
      const cur = ytPlayer.getCurrentTime() || 0;
      const dur = ytPlayer.getDuration()    || 0;
      if (dur > 0) {
        const pct = (cur / dur) * 100;
        const sf  = $('vid-seek-fill');
        const si  = $('vid-seek');
        if (sf) sf.style.width = pct + '%';
        if (si) si.value       = pct;

        const fmtT = s => { const m=Math.floor(s/60),sc=Math.floor(s%60); return m+':'+(sc<10?'0':'')+sc; };
        const tstr = fmtT(cur) + ' / ' + fmtT(dur);
        const tl   = $('vid-time-label');
        const vbt  = $('vb-time');
        if (tl)  tl.textContent  = tstr;
        if (vbt) vbt.textContent = tstr;
      }
    } catch(e) { /* player may not be ready yet */ }
  }, 500);
}

/* ── Bind all custom controls ── */
function bindYTControls() {
  const wrap     = $('vid-wrap');
  const playBtn  = $('vid-play-btn');
  const muteBtn  = $('vid-mute-btn');
  const seekInp  = $('vid-seek');
  const volRange = $('vid-vol-range');
  const skipBack = $('vid-skip-back');
  const skipFwd  = $('vid-skip-fwd');
  const speedSel = $('vid-speed');
  const qualSel  = $('vid-quality');
  const fullBtn  = $('vid-fullscreen-btn');
  const replayBtn= $('vid-replay-btn');
  const endedOvl = $('vid-ended');
  const controls = $('vid-controls');

  function safeCall(fn) { try { if(ytReady&&ytPlayer) fn(); } catch(e){} }

  /* Play / Pause */
  function togglePlay() {
    safeCall(() => {
      const state = ytPlayer.getPlayerState();
      if (state === YT.PlayerState.PLAYING) { ytPlayer.pauseVideo(); }
      else { ytPlayer.playVideo(); }
    });
  }

  // Click on player area (but not controls) toggles play
  if (wrap) {
    wrap.addEventListener('click', e => {
      if (e.target.closest('#vid-controls')) return;
      togglePlay();
    });
  }

  if (playBtn) playBtn.addEventListener('click', e => { e.stopPropagation(); togglePlay(); });

  /* Replay */
  if (replayBtn) {
    replayBtn.addEventListener('click', e => {
      e.stopPropagation();
      if (endedOvl) endedOvl.classList.add('hidden');
      safeCall(() => { ytPlayer.seekTo(0, true); ytPlayer.playVideo(); });
      showToast('↺ Replaying');
    });
  }

  /* Skip ±10s */
  if (skipBack) skipBack.addEventListener('click', e => {
    e.stopPropagation();
    safeCall(() => { ytPlayer.seekTo(Math.max(0, ytPlayer.getCurrentTime()-10), true); showToast('⟨ −10s'); });
  });
  if (skipFwd) skipFwd.addEventListener('click', e => {
    e.stopPropagation();
    safeCall(() => { ytPlayer.seekTo(ytPlayer.getCurrentTime()+10, true); showToast('+10s ⟩'); });
  });

  /* Seek bar drag */
  if (seekInp) {
    seekInp.addEventListener('input', e => {
      e.stopPropagation();
      safeCall(() => {
        const dur = ytPlayer.getDuration() || 0;
        const t   = (seekInp.value / 100) * dur;
        ytPlayer.seekTo(t, true);
        const sf = $('vid-seek-fill');
        if (sf) sf.style.width = seekInp.value + '%';
      });
    });
  }

  /* Volume slider */
  if (volRange) {
    volRange.addEventListener('input', e => {
      e.stopPropagation();
      currentVolume = parseInt(volRange.value);
      isMutedYT     = currentVolume === 0;
      safeCall(() => {
        if (isMutedYT) { ytPlayer.mute(); }
        else { ytPlayer.unMute(); ytPlayer.setVolume(currentVolume); }
      });
      updateYTVolUI(currentVolume, isMutedYT);
    });
  }

  /* Mute button */
  if (muteBtn) {
    muteBtn.addEventListener('click', e => {
      e.stopPropagation();
      isMutedYT = !isMutedYT;
      safeCall(() => {
        if (isMutedYT) { ytPlayer.mute(); }
        else {
          ytPlayer.unMute();
          if (currentVolume === 0) { currentVolume = 70; ytPlayer.setVolume(70); }
          else { ytPlayer.setVolume(currentVolume); }
        }
      });
      updateYTVolUI(currentVolume, isMutedYT);
      showToast(isMutedYT ? '🔇 Muted' : '🔊 Unmuted');
    });
  }

  /* Playback speed */
  if (speedSel) {
    speedSel.addEventListener('change', e => {
      e.stopPropagation();
      const spd = parseFloat(speedSel.value);
      safeCall(() => ytPlayer.setPlaybackRate(spd));
      const vbS = $('vb-speed');
      if (vbS) vbS.textContent = spd + '× Speed';
      showToast('Speed: ' + spd + '×');
    });
  }

  /* Quality */
  if (qualSel) {
    qualSel.addEventListener('change', e => {
      e.stopPropagation();
      const q   = qualSel.value;
      const lbl = qualSel.options[qualSel.selectedIndex].text;
      safeCall(() => ytPlayer.setPlaybackQuality(q));
      const vbQ = $('vb-quality');
      if (vbQ) vbQ.textContent = lbl;
      showToast('Quality: ' + lbl);
    });
  }

  /* Fullscreen — fullscreen the whole section wrapper */
  if (fullBtn) {
    fullBtn.addEventListener('click', e => {
      e.stopPropagation();
      const el = $('vid-wrap');
      if (!document.fullscreenElement) {
        (el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || (()=>{})).call(el);
        fullBtn.textContent = '⛶';
        showToast('⛶ Fullscreen');
      } else {
        (document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || (()=>{})).call(document);
        fullBtn.textContent = '⛶';
      }
    });
  }

  /* Stop controls row from bubbling clicks to the video toggle */
  if (controls) controls.addEventListener('click', e => e.stopPropagation());

  /* ── Keyboard shortcuts (active when Film section is visible) ── */
  document.addEventListener('keydown', e => {
    const sec = $('cooking-video');
    if (!sec) return;
    const rect = sec.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) return;
    if (['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)) return;

    if (e.code === 'Space') {
      e.preventDefault(); togglePlay();
    }
    if (e.key === 'm' || e.key === 'M') {
      muteBtn && muteBtn.click();
    }
    if (e.key === 'f' || e.key === 'F') {
      fullBtn && fullBtn.click();
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      safeCall(() => { ytPlayer.seekTo(Math.max(0,ytPlayer.getCurrentTime()-10),true); showToast('⟨ −10s'); });
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      safeCall(() => { ytPlayer.seekTo(ytPlayer.getCurrentTime()+10,true); showToast('+10s ⟩'); });
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      currentVolume = Math.min(100, currentVolume+10); isMutedYT=false;
      safeCall(() => { ytPlayer.unMute(); ytPlayer.setVolume(currentVolume); });
      updateYTVolUI(currentVolume, false);
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      currentVolume = Math.max(0, currentVolume-10);
      safeCall(() => ytPlayer.setVolume(currentVolume));
      updateYTVolUI(currentVolume, currentVolume===0);
    }
  });
}

function initVideo() {
  // The actual init happens via window.onYouTubeIframeAPIReady
  // which is called automatically by the YT API script.
  // If the API already loaded before this function ran, call it manually.
  if (window.YT && window.YT.Player) {
    window.onYouTubeIframeAPIReady();
  }
  // Otherwise it fires automatically when the YT script finishes loading.
}

/* ─────────────── FOOD CANVAS PARTICLES ─────────────── */
function initCanvas() {
  const canvas = $('food-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const FOODS = ['🍅','🧄','🌿','🫐','🌶','🍋','🧅','🥕','🥦','🍄','🧀','🫒','🍓','🥚','🌾','🫑','🍇','🫚'];

  let W, H, particles=[];

  function resize() {
    W = canvas.width  = canvas.offsetWidth  || window.innerWidth;
    H = canvas.height = canvas.offsetHeight || window.innerHeight;
  }

  class P {
    constructor(init) {
      this.x    = Math.random()*W;
      this.y    = init ? Math.random()*H : H+40;
      this.e    = FOODS[Math.floor(Math.random()*FOODS.length)];
      this.sz   = 13+Math.random()*18;
      this.vy   = -(0.18+Math.random()*.5);
      this.vx   = (Math.random()-.5)*.28;
      this.rot  = Math.random()*Math.PI*2;
      this.rv   = (Math.random()-.5)*.007;
      this.a    = 0;
      this.ta   = .07+Math.random()*.1;
    }
    tick() {
      this.y   += this.vy;
      this.x   += this.vx;
      this.rot += this.rv;
      if (this.a < this.ta) this.a += .0025;
      if (this.y < -50) { this.x=Math.random()*W; this.y=H+40; this.a=0; }
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.a;
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot);
      ctx.font = this.sz+'px serif';
      ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText(this.e, 0, 0);
      ctx.restore();
    }
  }

  function spawn() {
    const n = Math.min(40, Math.floor((W*H)/20000));
    particles = Array.from({length:n}, (_,i) => new P(true));
  }

  function loop() {
    ctx.clearRect(0,0,W,H);
    particles.forEach(p => { p.tick(); p.draw(); });
    requestAnimationFrame(loop);
  }

  resize(); spawn(); loop();
  window.addEventListener('resize', () => { resize(); spawn(); });
}

/* ─────────────── REVEAL OBSERVER ─────────────── */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
}, {threshold:.1});

/* ─────────────── RENDER RECIPES ─────────────── */
function allRecipes() { return [...RECIPES, ...builtList]; }

function cardHTML(r) {
  const sv = savedIds.includes(r.id);
  const tt = r.prepTime + r.cookTime;
  return `<div class="recipe-card" data-id="${r.id}" style="animation-delay:${Math.random()*.25}s">
    <div class="card-img">
      <img src="${r.img}" alt="${r.title}" loading="lazy"/>
      <div class="card-badges">
        <span class="badge b-cat">${r.category}</span>
        ${r.vegan?'<span class="badge b-vegan">🌱 Vegan</span>':''}
        ${r.quick?'<span class="badge b-quick">⚡ Quick</span>':''}
      </div>
    </div>
    <div class="card-body">
      <h3 class="card-title">${r.title}</h3>
      <p class="card-desc">${r.desc}</p>
      <div class="card-meta">
        <span>⏱ ${tt} min</span><span>🍽 ${r.servings} serv</span>
        <span>📊 ${r.difficulty}</span><span>🌍 ${r.cuisine}</span>
      </div>
      <div class="card-actions">
        <button class="ca-btn ca-view"  data-id="${r.id}">View</button>
        <button class="ca-btn ca-save ${sv?'saved':''}" data-id="${r.id}">${sv?'♥ Saved':'♡ Save'}</button>
        <button class="ca-btn ca-timer" data-id="${r.id}" data-cook="${r.cookTime}">⏱ Timer</button>
      </div>
    </div>
  </div>`;
}

function renderRecipes() {
  const grid  = $('recipe-grid');
  const noRes = $('no-results');
  if (!grid) return;
  const all = allRecipes();
  const filtered = all.filter(r => {
    const mf = activeFilter==='all'||r.category===activeFilter||(activeFilter==='vegan'&&r.vegan)||(activeFilter==='quick'&&r.quick);
    const q  = searchQ.toLowerCase();
    const ms = !q||r.title.toLowerCase().includes(q)||r.desc.toLowerCase().includes(q)||(r.cuisine&&r.cuisine.toLowerCase().includes(q))||(r.tags&&r.tags.some(t=>t.toLowerCase().includes(q)));
    return mf && ms;
  });
  if (filtered.length===0) { grid.innerHTML=''; if(noRes) noRes.classList.remove('hidden'); return; }
  if (noRes) noRes.classList.add('hidden');
  grid.innerHTML = filtered.map(r=>cardHTML(r)).join('');
  bindCards(grid);
}

function renderSaved() {
  const grid = $('saved-grid');
  if (!grid) return;
  const items = allRecipes().filter(r=>savedIds.includes(r.id));
  if (items.length===0) {
    grid.innerHTML=`<div class="empty-saved"><p class="empty-icon">📖</p><p class="empty-title">No saved recipes yet.</p><p class="empty-hint">Tap ♡ on any recipe card to save it here.</p></div>`;
    return;
  }
  grid.innerHTML = items.map(r=>cardHTML(r)).join('');
  bindCards(grid);
}

function bindCards(container) {
  container.querySelectorAll('.ca-view').forEach(b  => b.addEventListener('click', e => { e.stopPropagation(); openModal(parseInt(b.dataset.id)); }));
  container.querySelectorAll('.ca-save').forEach(b  => b.addEventListener('click', e => { e.stopPropagation(); toggleSave(parseInt(b.dataset.id)); }));
  container.querySelectorAll('.ca-timer').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    const m = parseInt(b.dataset.cook)||0;
    if (!m) return showToast('No cook time for this recipe');
    $('t-min').value=m; $('t-sec').value=0; $('t-hr').value=0;
    $('t-name').value='Cooking timer';
    $('timer').scrollIntoView({behavior:'smooth'});
    showToast(`⏱ Timer set to ${m} min`);
  }));
  container.querySelectorAll('.recipe-card').forEach(c => c.addEventListener('click', () => openModal(parseInt(c.dataset.id))));
}

function toggleSave(id) {
  if (savedIds.includes(id)) { savedIds=savedIds.filter(s=>s!==id); showToast('Removed from saved'); }
  else { savedIds.push(id); showToast('♥ Recipe saved!'); }
  savePersist(); renderRecipes(); renderSaved(); updateSavedCountHUD();
}

/* ─────────────── MODAL ─────────────── */
function scaleAmt(amt, ratio) {
  return String(amt).replace(/[\d.\/]+/g, m => {
    if (m.includes('/')) {
      const p = m.split('/'); const v = parseFloat(p[0])/parseFloat(p[1]);
      return Math.round(v*ratio*100)/100;
    }
    const n = parseFloat(m);
    return isNaN(n) ? m : Math.round(n*ratio*100)/100;
  });
}

function openModal(id) {
  const r = allRecipes().find(x=>x.id===id);
  if (!r) return;
  const sv = savedIds.includes(id);
  let baseServ = r.servings;
  const mb = $('modal-body');

  mb.innerHTML = `
    <img class="modal-hero-img" src="${r.img}" alt="${r.title}"/>
    <div class="modal-body-inner">
      <h2 class="modal-title">${r.title}</h2>
      <div class="modal-meta">
        <span>🌍 ${r.cuisine}</span>
        <span>⏱ Prep: ${r.prepTime} min</span>
        <span>🔥 Cook: ${r.cookTime} min</span>
        <span>🍽 Serves: <span id="m-serv">${r.servings}</span></span>
        <span>📊 ${r.difficulty}</span>
      </div>
      <div class="modal-scaler">
        <label>Servings:</label>
        <input type="number" id="m-scale-in" value="${r.servings}" min="1" max="100"/>
        <button class="btn-sm" id="m-scale-btn">Scale</button>
        <span style="font-family:var(--fm);font-size:.58rem;color:var(--mist);margin-left:8px">adjust to rescale</span>
      </div>
      <p class="modal-desc">${r.desc}</p>
      <h4 class="modal-sec">Ingredients</h4>
      <ul class="modal-ings" id="m-ings">
        ${r.ingredients.map(i=>`<li><span>${i.amount}</span><span>${i.name}</span></li>`).join('')}
      </ul>
      <h4 class="modal-sec">Method</h4>
      <div class="modal-steps">
        ${r.steps.map((s,i)=>`<div class="modal-step"><div class="step-num">${i+1}</div><div class="step-text">${s}</div></div>`).join('')}
      </div>
      <div class="modal-actions">
        <button class="btn-primary"  id="m-save-btn">${sv?'♥ Saved':'♡ Save Recipe'}</button>
        <button class="btn-ghost"    id="m-timer-btn">⏱ Cook Timer (${r.cookTime} min)</button>
        <button class="btn-ghost"    id="m-print-btn">🖨 Print</button>
      </div>
    </div>
  `;

  $('recipe-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  $('m-save-btn').addEventListener('click', () => {
    toggleSave(id);
    $('m-save-btn').textContent = savedIds.includes(id) ? '♥ Saved' : '♡ Save Recipe';
  });
  $('m-timer-btn').addEventListener('click', () => {
    $('t-min').value=r.cookTime; $('t-sec').value=0; $('t-hr').value=0; $('t-name').value=r.title;
    closeModal();
    $('timer').scrollIntoView({behavior:'smooth'});
    showToast(`⏱ ${r.cookTime} min timer set`);
  });
  $('m-print-btn').addEventListener('click', () => window.print());
  $('m-scale-btn').addEventListener('click', () => {
    const ns = parseInt($('m-scale-in').value)||r.servings;
    const ratio = ns/r.servings;
    const list = $('m-ings');
    list.innerHTML = r.ingredients.map(i=>`<li><span>${scaleAmt(i.amount,ratio)}</span><span>${i.name}</span></li>`).join('');
    $('m-serv').textContent = ns;
    showToast(`Scaled to ${ns} servings`);
  });
}

function closeModal() {
  $('recipe-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

$('modal-close').addEventListener('click', closeModal);
$('recipe-modal').addEventListener('click', e => { if(e.target===$('recipe-modal')) closeModal(); });

/* ─────────────── SEARCH + FILTER ─────────────── */
$('search-input').addEventListener('input', e => {
  searchQ = e.target.value;
  $('search-clear').classList.toggle('hidden', !searchQ);
  renderRecipes();
});
$('search-clear').addEventListener('click', () => {
  $('search-input').value=''; searchQ='';
  $('search-clear').classList.add('hidden'); renderRecipes();
});
$$('.chip').forEach(c => c.addEventListener('click', () => {
  $$('.chip').forEach(x=>x.classList.remove('active'));
  c.classList.add('active'); activeFilter = c.dataset.filter; renderRecipes();
}));

/* ─────────────── BUILDER ─────────────── */
function renderBIngredients() {
  const el = $('ing-list'); if(!el) return;
  el.innerHTML = bIngredients.map((i,idx)=>`
    <div class="ing-item">
      <span><strong>${i.amount}</strong> — ${i.name}</span>
      <button class="del-btn" data-t="ing" data-i="${idx}">✕</button>
    </div>`).join('');
  el.querySelectorAll('.del-btn').forEach(b=>b.addEventListener('click',()=>{ bIngredients.splice(parseInt(b.dataset.i),1); renderBIngredients(); }));
}
function renderBSteps() {
  const el = $('step-list'); if(!el) return;
  el.innerHTML = bSteps.map((s,idx)=>`
    <div class="step-item">
      <span><strong>${idx+1}.</strong> ${s}</span>
      <button class="del-btn" data-t="st" data-i="${idx}">✕</button>
    </div>`).join('');
  el.querySelectorAll('.del-btn').forEach(b=>b.addEventListener('click',()=>{ bSteps.splice(parseInt(b.dataset.i),1); renderBSteps(); }));
}

$('add-ing').addEventListener('click', () => {
  const a=$('ing-amt').value.trim(), n=$('ing-name').value.trim();
  if(!a||!n) return showToast('⚠ Fill in amount and name');
  bIngredients.push({amount:a,name:n}); $('ing-amt').value=''; $('ing-name').value=''; renderBIngredients();
});
$('add-step').addEventListener('click', () => {
  const s=$('step-txt').value.trim();
  if(!s) return showToast('⚠ Write the step first');
  bSteps.push(s); $('step-txt').value=''; renderBSteps();
});

$('save-recipe').addEventListener('click', () => {
  const name = $('b-name').value.trim();
  if (!name) return showToast('⚠ Give your recipe a name!');
  if (bIngredients.length===0) return showToast('⚠ Add at least one ingredient');
  if (bSteps.length===0) return showToast('⚠ Add at least one step');
  const r = {
    id:Date.now(), title:name,
    desc:$('b-desc').value.trim()||'A custom recipe.',
    category:$('b-cat').value||'dinner', cuisine:'Custom',
    prepTime:parseInt($('b-prep').value)||15,
    cookTime:parseInt($('b-cook').value)||30,
    servings:parseInt($('b-serv').value)||4,
    difficulty:$('b-diff').value||'Easy',
    tags:['custom'],vegan:false,quick:false,
    img:'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&q=80',
    ingredients:[...bIngredients], steps:[...bSteps], isCustom:true
  };
  builtList.push(r); savedIds.push(r.id); savePersist();
  $('b-name').value=$('b-desc').value=$('b-prep').value=$('b-cook').value=$('b-serv').value='';
  bIngredients=[]; bSteps=[]; renderBIngredients(); renderBSteps();
  renderRecipes(); renderSaved(); updateSavedCountHUD();
  showToast(`✦ "${name}" saved to your collection!`);
});
$('clear-builder').addEventListener('click', () => {
  $('b-name').value=$('b-desc').value=$('b-prep').value=$('b-cook').value=$('b-serv').value='';
  bIngredients=[]; bSteps=[]; renderBIngredients(); renderBSteps(); showToast('Builder cleared');
});

/* ─────────────── CONVERTERS ─────────────── */
const VOL = {cup:236.588,tbsp:14.787,tsp:4.929,ml:1,l:1000,floz:29.574};
const WGT = {g:1,kg:1000,oz:28.3495,lb:453.592};
function convVol(){const v=parseFloat($('vol-val').value),f=$('vol-from').value,t=$('vol-to').value;$('vol-result').textContent=isNaN(v)?'—':Math.round(v*VOL[f]/VOL[t]*1000)/1000+' '+t;}
function convWgt(){const v=parseFloat($('wt-val').value),f=$('wt-from').value,t=$('wt-to').value;$('wt-result').textContent=isNaN(v)?'—':Math.round(v*WGT[f]/WGT[t]*1000)/1000+' '+t;}
function convTmp(){
  const v=parseFloat($('tmp-val').value),f=$('tmp-from').value,t=$('tmp-to').value;
  if(isNaN(v)){$('tmp-result').textContent='—';return;}
  let c=f==='C'?v:f==='F'?(v-32)*5/9:v*25+135;
  $('tmp-result').textContent=t==='C'?c.toFixed(1)+' °C':t==='F'?(c*9/5+32).toFixed(1)+' °F':'Gas '+Math.round((c-135)/25);
}
['vol-val','vol-from','vol-to'].forEach(id=>{const e=$(id);if(e)e.addEventListener('input',convVol);});
['wt-val','wt-from','wt-to'].forEach(id=>{const e=$(id);if(e)e.addEventListener('input',convWgt);});
['tmp-val','tmp-from','tmp-to'].forEach(id=>{const e=$(id);if(e)e.addEventListener('input',convTmp);});

$('sc-btn').addEventListener('click',()=>{
  const orig=parseFloat($('sc-orig').value)||4, nw=parseFloat($('sc-new').value)||8;
  const ratio=nw/orig, raw=$('sc-text').value.trim();
  if(!raw) return showToast('⚠ Paste your ingredients first');
  const out=$('sc-result');
  out.textContent=raw.split('\n').map(line=>line.replace(/[\d.\/]+/g,m=>{
    if(m.includes('/')){const p=m.split('/');return Math.round(parseFloat(p[0])/parseFloat(p[1])*ratio*100)/100;}
    const n=parseFloat(m);return isNaN(n)?m:Math.round(n*ratio*100)/100;
  })).join('\n');
  out.classList.remove('hidden'); showToast(`Scaled ${orig} → ${nw} servings`);
});

/* ─────────────── TIMER ─────────────── */
const CIRCUM = 2*Math.PI*98; // r=98

function updateFace(rem, tot) {
  const disp = $('t-display'), ring = $('t-ring'), lbl = $('t-label'), hv = $('hud-timer-val');
  if(disp) disp.textContent = fmtTime(rem);
  if(hv)   hv.textContent   = rem>0 ? fmtTime(rem) : '—';
  if(ring && tot>0) ring.style.strokeDashoffset = CIRCUM*(1-rem/tot);
  if(lbl)  lbl.textContent  = timerLabel||(rem>0?'Cooking…':'Set a time');
}

function startTimer() {
  if(timerRunning&&!timerPaused) return;
  if(!timerPaused) {
    const h=parseInt($('t-hr').value)||0, m=parseInt($('t-min').value)||0, s=parseInt($('t-sec').value)||0;
    timerTotal=timerRemaining=h*3600+m*60+s; timerLabel=$('t-name').value||'';
    if(!timerTotal) return showToast('⚠ Set a time first');
  }
  timerRunning=true; timerPaused=false;
  $('t-start').disabled=true; $('t-pause').disabled=false;
  timerInterval = setInterval(()=>{
    timerRemaining--;
    updateFace(timerRemaining, timerTotal);
    if(timerRemaining<=0){
      clearInterval(timerInterval); timerRunning=false;
      $('t-start').disabled=false; $('t-pause').disabled=true;
      const ring=$('t-ring'); if(ring){ring.style.stroke='#4a7c3f';setTimeout(()=>{if(ring)ring.style.stroke='url(#tg)';},2200);}
      showToast('🔔 Timer done! '+(timerLabel?`"${timerLabel}"`:''));
    }
  },1000);
}
function pauseTimer(){if(!timerRunning)return;clearInterval(timerInterval);timerPaused=true;timerRunning=false;$('t-start').disabled=false;$('t-pause').disabled=true;showToast('⏸ Paused');}
function resetTimer(){clearInterval(timerInterval);timerRunning=timerPaused=false;timerRemaining=timerTotal=0;$('t-start').disabled=false;$('t-pause').disabled=true;updateFace(0,1);showToast('↺ Reset');}

$('t-start').addEventListener('click', startTimer);
$('t-pause').addEventListener('click', pauseTimer);
$('t-reset').addEventListener('click', resetTimer);

$$('.preset').forEach(b=>b.addEventListener('click',()=>{
  $('t-min').value=parseInt(b.dataset.min); $('t-sec').value=0; $('t-hr').value=0;
  showToast(`⏱ Set to ${b.dataset.min} min`);
}));

$('add-multi-btn').addEventListener('click',()=>{
  const name=prompt('Timer label:')||'Timer';
  const m=parseInt(prompt('Minutes:'));
  if(!m||m<=0) return showToast('⚠ Enter valid minutes');
  const id=mtIdCounter++, tot=m*60;
  const entry={id,name,remaining:tot,total:tot,done:false,interval:null};
  multiTimers.push(entry);
  entry.interval=setInterval(()=>{
    entry.remaining--;
    renderMultiTimers();
    if(entry.remaining<=0){clearInterval(entry.interval);entry.done=true;renderMultiTimers();showToast(`🔔 "${entry.name}" done!`);}
  },1000);
  renderMultiTimers();
  showToast(`⏱ Started: ${name} (${m} min)`);
});

function renderMultiTimers(){
  const list=$('multi-list');if(!list)return;
  if(!multiTimers.length){list.innerHTML='<p class="empty-timers">No timers running yet.</p>';return;}
  list.innerHTML=multiTimers.map(mt=>`
    <div class="mt-item${mt.done?' done':''}" data-mtid="${mt.id}">
      <span class="mt-name">${mt.done?'✓ ':''} ${mt.name}</span>
      <span class="mt-time">${fmtTime(mt.remaining)}</span>
      <button class="mt-del" data-mtid="${mt.id}">✕</button>
    </div>`).join('');
  list.querySelectorAll('.mt-del').forEach(b=>b.addEventListener('click',()=>{
    const id=parseInt(b.dataset.mtid), idx=multiTimers.findIndex(t=>t.id===id);
    if(idx>-1){clearInterval(multiTimers[idx].interval);multiTimers.splice(idx,1);}
    renderMultiTimers();
  }));
}

/* ─────────────── DARK MODE ─────────────── */
$('theme-toggle').addEventListener('click',()=>{
  isDark=!isDark;
  document.body.classList.toggle('dark',isDark);
  $('theme-toggle').textContent=isDark?'☾':'☀';
  showToast(isDark?'🌙 Dark mode':'☀ Light mode');
});

/* ─────────────── RESIZE HUD ─────────────── */
window.addEventListener('resize',()=>{
  updateHUD();
  const rf=$('hud-resize');
  if(rf) rf.classList.remove('hidden');
  clearTimeout(resizeTimer);
  resizeTimer=setTimeout(()=>{ const r=$('hud-resize');if(r)r.classList.add('hidden'); },1100);
});

/* ─────────────── SCROLL ─────────────── */
let ticking=false;
window.addEventListener('scroll',()=>{
  if(!ticking){requestAnimationFrame(()=>{updateScrollHUD();doParallax();ticking=false;});ticking=true;}
},{passive:true});

/* ─────────────── SMOOTH ANCHORS ─────────────── */
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();
  const t=document.querySelector(a.getAttribute('href'));
  if(t) t.scrollIntoView({behavior:'smooth'});
}));

/* ─────────────── KEYBOARD ─────────────── */
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') closeModal();
  if(e.key==='d'||e.key==='D'){isDark=!isDark;document.body.classList.toggle('dark',isDark);$('theme-toggle').textContent=isDark?'☾':'☀';}
});

/* ─────────────── INIT ─────────────── */
function initApp() {
  updateHUD();
  updateScrollHUD();
  renderRecipes();
  renderSaved();
  renderMultiTimers();
  updateSavedCountHUD();
  updateFace(0,1);
  initCanvas();
  initVideo();

  // Reveal observers
  $$('.sec-header,.conv-card,.timer-main,.timer-side').forEach(el=>{
    el.classList.add('reveal'); revObs.observe(el);
  });

  setTimeout(()=>showToast('🍳 Welcome to Recipe Is Everything'),500);
}

document.addEventListener('DOMContentLoaded', runPreloader);