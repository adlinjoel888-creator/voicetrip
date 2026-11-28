import { DESTINATIONS, ACCOMMODATIONS, buildSampleItinerary } from './data/travelData.js';
import { VoiceSpeechService } from './ai/speechService.js';
import { processUserQuery } from './ai/intentEngine.js';
import { t } from './ui/i18n.js';
import {
  renderDiscoverView,
  renderAttractionsView,
  renderTransportView,
  renderStaysView,
  renderPlannerView
} from './ui/components.js';

const speech = new VoiceSpeechService();
const themeToggleBtn = document.getElementById('themeToggle');

function applyTheme(theme, persist = false) {
  const nextTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = nextTheme;
  themeToggleBtn.setAttribute('aria-pressed', String(nextTheme === 'dark'));
  themeToggleBtn.querySelector('.theme-toggle-label').textContent = nextTheme === 'dark' ? 'Light' : 'Dark';
  const action = `Switch to ${nextTheme === 'dark' ? 'light' : 'dark'} theme`;
  themeToggleBtn.setAttribute('aria-label', action);
  themeToggleBtn.title = action;

  if (persist) {
    try {
      localStorage.setItem('voicetrip-theme', nextTheme);
    } catch {
      // Keep the selected theme for this session when storage is unavailable.
    }
  }
}

let savedTheme = 'light';
try {
  savedTheme = localStorage.getItem('voicetrip-theme') === 'dark' ? 'dark' : 'light';
} catch {
  // The light theme is the default when storage is unavailable.
}
applyTheme(savedTheme);

const defaultDest = DESTINATIONS[0];

const state = {
  activeView: 'discover',
  language: 'en-IN',
  isMuted: false,
  selectedDestinationId: defaultDest.id,
  selectedAttractionId: defaultDest.attractions[0].id,
  attractionCategory: 'all',
  searchQuery: '',
  transportOrigin: 'Coimbatore',
  transportDestinationId: defaultDest.id,
  transportAttractionId: null,
  stayFilters: {
    destinationId: defaultDest.id,
    type: 'All',
    maxBudget: 6000,
    nearAttraction: ''
  },
  stayFiltersDirtyByAI: false,
  lastStayResults: ACCOMMODATIONS.filter((s) => s.destinationId === defaultDest.id),
  highlightStayId: null,
  compareStayIds: [],
  itinerary: buildSampleItinerary(defaultDest, 2),
  lastIntent: null,
  messages: [
    {
      role: 'ai',
      text: 'Vanakkam! I am VoiceTrip, your AI travel companion for South India. Tap the mic or a quick prompt to explore Ooty, Kodaikanal, Munnar, Yercaud, Kanyakumari, or Coimbatore.'
    }
  ]
};

const QUICK_PROMPTS = {
  'en-IN': [
    'Show me tourist places in Ooty',
    'Show me famous places',
    'What is special about Doddabetta Peak?',
    'How can I reach Ooty from Coimbatore?',
    'How do I reach the lake?',
    'I need a homestay near Ooty Lake under ₹2,000',
    'Show me the cheapest one',
    'Plan a two-day trip to Ooty'
  ],
  'ta-IN': [
    'ஊட்டி இடங்கள் காட்டு',
    'பிரபலமான இடங்கள் காட்டு',
    'தொட்டபெட்டா சிகரம் பற்றி சொல்லு',
    'கோயம்புத்தூரிலிருந்து ஊட்டி எப்படி போவது?',
    'ஊட்டி ஏரி அருகே தங்கும் இடம்',
    'ஊட்டிக்கு 2 நாள் பயண திட்டம்'
  ]
};

// DOM references
const workspaceEl = document.getElementById('workspace');
const chatFeedEl = document.getElementById('chatFeed');
const promptChipsEl = document.getElementById('promptChips');
const micPrimaryBtn = document.getElementById('micPrimaryBtn');
const micBtnLabel = document.getElementById('micBtnLabel');
const muteSpeechBtn = document.getElementById('muteSpeechBtn');
const resetChatBtn = document.getElementById('resetChatBtn');
const voiceStatusPill = document.getElementById('voiceStatusPill');
const voiceContextPill = document.getElementById('voiceContextPill');
const voiceOrbWrap = document.getElementById('voiceOrbWrap');
const interimEl = document.getElementById('interimTranscript');
const voiceInputForm = document.getElementById('voiceInputForm');
const voiceTextInput = document.getElementById('voiceTextInput');
const activeDestBadge = document.getElementById('activeDestBadge');
const voiceDock = document.getElementById('voiceDock');
const mobileVoiceToggle = document.getElementById('mobileVoiceToggle');

function getCurrentDest() {
  return DESTINATIONS.find((d) => d.id === state.selectedDestinationId) || DESTINATIONS[0];
}

function setVoiceVisual(mode, statusText) {
  voiceOrbWrap.classList.remove('listening', 'speaking');
  micPrimaryBtn.classList.remove('listening');
  if (mode === 'listening') {
    voiceOrbWrap.classList.add('listening');
    micPrimaryBtn.classList.add('listening');
    micBtnLabel.textContent = t(state.language, 'listeningBtn');
  } else if (mode === 'speaking') {
    voiceOrbWrap.classList.add('speaking');
    micBtnLabel.textContent = t(state.language, 'tapToSpeak');
  } else {
    micBtnLabel.textContent = t(state.language, 'tapToSpeak');
  }
  voiceStatusPill.textContent = statusText || t(state.language, 'ready');
}

function applyActions(actions = []) {
  for (const act of actions) {
    switch (act.type) {
      case 'SET_VIEW':
        state.activeView = act.view;
        break;
      case 'SET_LANGUAGE':
        state.language = act.language;
        speech.setLanguage(act.language);
        break;
      case 'SELECT_DESTINATION': {
        if (state.selectedDestinationId !== act.destinationId) {
          state.selectedDestinationId = act.destinationId;
          const dest = getCurrentDest();
          state.selectedAttractionId = dest.attractions[0]?.id || null;
          state.stayFilters.destinationId = dest.id;
          state.stayFilters.nearAttraction = '';
          state.stayFiltersDirtyByAI = false;
          state.highlightStayId = null;
          state.transportDestinationId = dest.id;
          state.transportAttractionId = null;
        }
        break;
      }
      case 'SELECT_ATTRACTION':
        state.selectedAttractionId = act.attractionId;
        break;
      case 'SET_ATTRACTION_CATEGORY':
        state.attractionCategory = act.category;
        break;
      case 'SET_TRANSPORT_QUERY':
        state.transportOrigin = act.origin;
        state.transportDestinationId = act.destinationId;
        state.transportAttractionId = act.attractionId;
        break;
      case 'SET_STAY_FILTERS':
        state.stayFilters = { ...state.stayFilters, ...act.filters };
        state.lastStayResults = act.stays;
        state.stayFiltersDirtyByAI = true;
        state.highlightStayId = act.stays[0]?.id || null;
        break;
      case 'SET_STAY_RESULTS':
        state.lastStayResults = act.stays;
        state.stayFiltersDirtyByAI = true;
        state.highlightStayId = act.highlightStayId || null;
        break;
      case 'SET_ITINERARY':
        state.itinerary = act.itinerary;
        break;
      case 'ADD_ITINERARY_ITEM': {
        const dest = getCurrentDest();
        if (state.itinerary.destinationId !== dest.id) {
          state.itinerary = buildSampleItinerary(dest, 2);
        }
        const dayIdx = Math.max(0, Math.min(state.itinerary.days.length - 1, (act.dayNumber || 1) - 1));
        const day = state.itinerary.days[dayIdx];
        if (!day.items.some((i) => i.id === act.attraction.id)) {
          day.items.push({
            id: act.attraction.id,
            time: '4:00 PM',
            duration: act.attraction.duration,
            travelNote: act.attraction.localAccess,
            transport: 'Auto / Cab',
            title: act.attraction.name
          });
        }
        break;
      }
      case 'REMOVE_ITINERARY_ITEM': {
        const q = (act.query || '').toLowerCase();
        state.itinerary.days.forEach((d) => {
          d.items = d.items.filter((i) => !i.title.toLowerCase().includes(q));
        });
        break;
      }
      case 'SET_LAST_INTENT':
        state.lastIntent = act.intent;
        break;
    }
  }
}

function handleConversationTurn(text, speakReply = true) {
  const clean = (text || '').trim();
  if (!clean) return;

  state.messages.push({ role: 'user', text: clean });
  const result = processUserQuery(clean, state);
  applyActions(result.actions);
  state.messages.push({ role: 'ai', text: result.reply });

  renderAll();

  if (speakReply && !state.isMuted) {
    setVoiceVisual('speaking', 'Speaking');
    speech.speak(result.reply, {
      onStart: () => setVoiceVisual('speaking', 'Speaking'),
      onEnd: () => setVoiceVisual('idle', 'Ready')
    });
  }
}

async function triggerMic() {
  if (speech.isListening) {
    speech.stopListening();
    setVoiceVisual('idle', t(state.language, 'ready'));
    interimEl.hidden = true;
    return;
  }

  setVoiceVisual('listening', t(state.language, 'listening'));
  interimEl.hidden = false;
  interimEl.textContent = state.language === 'ta-IN' ? 'மைக் தயாராகிறது...' : 'Checking microphone...';

  const started = await speech.startListening({
    onStart: (micLabel) => {
      setVoiceVisual('listening', t(state.language, 'listening'));
      interimEl.hidden = false;
      interimEl.textContent =
        state.language === 'ta-IN'
          ? `கேட்கிறேன் (${micLabel})... இப்போது பேசுங்கள்`
          : `Listening (${micLabel})... speak clearly now`;
    },
    onInterim: (chunk) => {
      interimEl.hidden = false;
      interimEl.textContent = `"${chunk}"`;
    },
    onResult: (finalText) => {
      interimEl.hidden = true;
      setVoiceVisual('idle', t(state.language, 'ready'));
      handleConversationTurn(finalText, true);
    },
    onError: (msg) => {
      interimEl.hidden = true;
      setVoiceVisual('idle', 'Mic Info');
      state.messages.push({ role: 'ai', text: msg });
      renderChat();
    },
    onEnd: () => {
      interimEl.hidden = true;
      if (voiceStatusPill.textContent === t(state.language, 'listening')) {
        setVoiceVisual('idle', t(state.language, 'ready'));
      }
    }
  });

  if (!started) {
    interimEl.hidden = true;
    setVoiceVisual('idle', 'Mic Info');
  }
}

function renderChat() {
  chatFeedEl.innerHTML = state.messages.map((m, i) => `
    <div class="chat-msg ${m.role}">
      <div>${m.text.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
      ${m.role === 'ai' ? `
        <div class="chat-msg-footer">
          <button class="replay-btn" data-replay-msg="${i}">🔊 Replay</button>
        </div>
      ` : ''}
    </div>
  `).join('');
  chatFeedEl.scrollTop = chatFeedEl.scrollHeight;

  const prompts = QUICK_PROMPTS[state.language] || QUICK_PROMPTS['en-IN'];
  promptChipsEl.innerHTML = prompts
    .map((p) => `<button type="button" class="prompt-chip" data-voice-sample="${p.replace(/"/g, '&quot;')}">${p}</button>`)
    .join('');

  const dest = getCurrentDest();
  const att = dest.attractions.find((a) => a.id === state.selectedAttractionId);
  voiceContextPill.textContent = `Context: ${dest.name}${att ? ` → ${att.name}` : ''}`;
  activeDestBadge.textContent = dest.name;
}

function renderNavAndLang() {
  const lang = state.language;
  document.getElementById('brandSub').textContent = t(lang, 'brandSub');
  document.getElementById('navDiscover').textContent = t(lang, 'navDiscover');
  document.getElementById('navAttractions').textContent = t(lang, 'navAttractions');
  document.getElementById('navTransport').textContent = t(lang, 'navTransport');
  document.getElementById('navStays').textContent = t(lang, 'navStays');
  document.getElementById('navPlanner').textContent = t(lang, 'navPlanner');
  document.getElementById('voiceDockTitle').textContent = t(lang, 'voiceTitle');
  document.getElementById('quickPromptsLabel').textContent = t(lang, 'tryPromptLabel');
  document.querySelector('.send-btn').textContent = t(lang, 'sendBtn');
  document.getElementById('footerLeft').textContent = t(lang, 'footerLeft');
  document.getElementById('footerRight').textContent = t(lang, 'footerRight');
  muteSpeechBtn.textContent = state.isMuted ? t(lang, 'muted') : t(lang, 'soundOn');
  resetChatBtn.textContent = t(lang, 'reset');
  if (!speech.isListening) {
    micBtnLabel.textContent = t(lang, 'tapToSpeak');
    if (voiceStatusPill.textContent === 'Ready' || voiceStatusPill.textContent === 'தயார்') {
      voiceStatusPill.textContent = t(lang, 'ready');
    }
  }

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === state.activeView);
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.language);
  });
  voiceTextInput.placeholder = t(lang, 'inputPlaceholder');
}

function renderWorkspace() {
  switch (state.activeView) {
    case 'attractions':
      workspaceEl.innerHTML = renderAttractionsView(state);
      break;
    case 'transport':
      workspaceEl.innerHTML = renderTransportView(state);
      break;
    case 'stays':
      workspaceEl.innerHTML = renderStaysView(state);
      break;
    case 'planner':
      workspaceEl.innerHTML = renderPlannerView(state);
      break;
    case 'discover':
    default:
      workspaceEl.innerHTML = renderDiscoverView(state);
      break;
  }
}

function renderAll() {
  renderNavAndLang();
  renderChat();
  renderWorkspace();
}

// Event delegation for workspace & dynamic controls
document.addEventListener('click', (e) => {
  if (e.target.closest('#themeToggle')) {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
    return;
  }

  const navBtn = e.target.closest('.nav-btn');
  if (navBtn) {
    state.activeView = navBtn.dataset.view;
    renderAll();
    return;
  }

  const langBtn = e.target.closest('.lang-btn');
  if (langBtn) {
    state.language = langBtn.dataset.lang;
    speech.setLanguage(state.language);
    setVoiceVisual('idle', t(state.language, 'ready'));
    const greet =
      state.language === 'ta-IN'
        ? 'வணக்கம்! தமிழ் மொழி இயக்கப்பட்டது. இப்போது ஊட்டி, கொடைக்கானல், மூணாறு, ஏற்காடு, கன்னியாகுமரி அல்லது கோயம்புத்தூர் பற்றி தமிழில் பேசலாம் அல்லது தட்டலாம்.'
        : 'Switched to English! Ask me about any South India destination, route, homestay, or trip plan.';
    state.messages.push({ role: 'ai', text: greet });
    renderAll();
    if (!state.isMuted) {
      speech.speak(greet);
    }
    return;
  }

  const brandHome = e.target.closest('#brandHome');
  if (brandHome) {
    state.activeView = 'discover';
    renderAll();
    return;
  }

  const voiceSample = e.target.closest('[data-voice-sample]');
  if (voiceSample) {
    handleConversationTurn(voiceSample.dataset.voiceSample, true);
    return;
  }

  const replayBtn = e.target.closest('[data-replay-msg]');
  if (replayBtn) {
    const msg = state.messages[Number(replayBtn.dataset.replayMsg)];
    if (msg) {
      setVoiceVisual('speaking', 'Speaking');
      speech.speak(msg.text, { onEnd: () => setVoiceVisual('idle', 'Ready') });
    }
    return;
  }

  if (e.target.closest('#heroSpeakBtn')) {
    triggerMic();
    return;
  }

  const openDest = e.target.closest('[data-open-dest], [data-select-dest]');
  if (openDest) {
    const id = openDest.dataset.openDest || openDest.dataset.selectDest;
    applyActions([
      { type: 'SELECT_DESTINATION', destinationId: id },
      { type: 'SET_ATTRACTION_CATEGORY', category: 'all' },
      { type: 'SET_VIEW', view: 'attractions' }
    ]);
    renderAll();
    return;
  }

  const openAtt = e.target.closest('[data-open-att]');
  if (openAtt) {
    const [destId, attId] = openAtt.dataset.openAtt.split(':');
    applyActions([
      { type: 'SELECT_DESTINATION', destinationId: destId },
      { type: 'SELECT_ATTRACTION', attractionId: attId },
      { type: 'SET_VIEW', view: 'attractions' }
    ]);
    renderAll();
    return;
  }

  const selectAtt = e.target.closest('[data-select-att]');
  if (selectAtt) {
    state.selectedAttractionId = selectAtt.dataset.selectAtt;
    renderAll();
    document.getElementById('attractionDetailCard')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  const catBtn = e.target.closest('[data-att-cat]');
  if (catBtn) {
    state.attractionCategory = catBtn.dataset.attCat;
    renderAll();
    return;
  }

  const reachAtt = e.target.closest('[data-reach-att]');
  if (reachAtt) {
    const dest = getCurrentDest();
    state.transportDestinationId = dest.id;
    state.transportAttractionId = reachAtt.dataset.reachAtt;
    state.activeView = 'transport';
    renderAll();
    return;
  }

  const staysNear = e.target.closest('[data-stays-near]');
  if (staysNear) {
    const dest = getCurrentDest();
    state.stayFilters = {
      destinationId: dest.id,
      type: 'All',
      maxBudget: 6000,
      nearAttraction: staysNear.dataset.staysNear
    };
    state.stayFiltersDirtyByAI = false;
    state.activeView = 'stays';
    renderAll();
    return;
  }

  const addPlanBtn = e.target.closest('[data-add-plan], [data-quick-add-att]');
  if (addPlanBtn) {
    const attId = addPlanBtn.dataset.addPlan || addPlanBtn.dataset.quickAddAtt;
    const dest = getCurrentDest();
    const att = dest.attractions.find((a) => a.id === attId);
    if (att) {
      applyActions([
        { type: 'ADD_ITINERARY_ITEM', attraction: att, dayNumber: 1 },
        { type: 'SET_VIEW', view: 'planner' }
      ]);
      renderAll();
    }
    return;
  }

  const removePlan = e.target.closest('[data-remove-plan]');
  if (removePlan) {
    const [dayNum, idx] = removePlan.dataset.removePlan.split(':').map(Number);
    const day = state.itinerary.days.find((d) => d.day === dayNum);
    if (day) day.items.splice(idx, 1);
    renderAll();
    return;
  }

  const planDaysBtn = e.target.closest('[data-plan-days]');
  if (planDaysBtn) {
    const dest = DESTINATIONS.find((d) => d.id === state.itinerary.destinationId) || getCurrentDest();
    state.itinerary = buildSampleItinerary(dest, Number(planDaysBtn.dataset.planDays));
    renderAll();
    return;
  }

  const toggleCompare = e.target.closest('[data-toggle-compare]');
  if (toggleCompare) {
    const id = toggleCompare.dataset.toggleCompare;
    if (state.compareStayIds.includes(id)) {
      state.compareStayIds = state.compareStayIds.filter((x) => x !== id);
    } else if (state.compareStayIds.length < 3) {
      state.compareStayIds.push(id);
    }
    renderAll();
    return;
  }

  if (e.target.closest('#clearCompareBtn')) {
    state.compareStayIds = [];
    renderAll();
    return;
  }

  if (e.target.closest('#clearStayFiltersBtn')) {
    state.stayFilters = {
      destinationId: state.selectedDestinationId,
      type: 'All',
      maxBudget: 6000,
      nearAttraction: ''
    };
    state.stayFiltersDirtyByAI = false;
    state.highlightStayId = null;
    renderAll();
    return;
  }

  if (e.target.closest('#destSearchAskBtn')) {
    const q = document.getElementById('destSearchInput')?.value?.trim();
    if (q) handleConversationTurn(`Show me ${q}`, true);
  }
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'destSearchInput') {
    state.searchQuery = e.target.value;
    renderWorkspace();
    const input = document.getElementById('destSearchInput');
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  } else if (e.target.id === 'stayBudgetFilter') {
    state.stayFilters.maxBudget = Number(e.target.value);
    state.stayFiltersDirtyByAI = false;
    renderWorkspace();
  }
});

document.addEventListener('change', (e) => {
  if (e.target.id === 'destSwitcher') {
    applyActions([{ type: 'SELECT_DESTINATION', destinationId: e.target.value }]);
    renderAll();
  } else if (e.target.id === 'stayDestFilter') {
    state.stayFilters.destinationId = e.target.value;
    state.stayFilters.nearAttraction = '';
    state.stayFiltersDirtyByAI = false;
    renderAll();
  } else if (e.target.id === 'stayTypeFilter') {
    state.stayFilters.type = e.target.value;
    state.stayFiltersDirtyByAI = false;
    renderAll();
  } else if (e.target.id === 'plannerDestSelect') {
    const dest = DESTINATIONS.find((d) => d.id === e.target.value) || getCurrentDest();
    state.selectedDestinationId = dest.id;
    state.itinerary = buildSampleItinerary(dest, state.itinerary.daysCount || 2);
    renderAll();
  } else if (e.target.id === 'transportDestSelect') {
    state.transportDestinationId = e.target.value;
    state.transportAttractionId = null;
    renderAll();
  } else if (e.target.id === 'transportAttSelect') {
    state.transportAttractionId = e.target.value || null;
    renderAll();
  }
});

document.addEventListener('submit', (e) => {
  if (e.target.id === 'transportForm') {
    e.preventDefault();
    const originVal = document.getElementById('transportOriginInput')?.value?.trim() || 'Coimbatore';
    state.transportOrigin = originVal;
    renderAll();
  }
});

micPrimaryBtn.addEventListener('click', triggerMic);

muteSpeechBtn.addEventListener('click', () => {
  state.isMuted = !state.isMuted;
  speech.setMuted(state.isMuted);
  muteSpeechBtn.textContent = state.isMuted ? '🔇 Muted' : '🔊 Sound On';
  if (state.isMuted) setVoiceVisual('idle', 'Muted');
  else setVoiceVisual('idle', 'Ready');
});

resetChatBtn.addEventListener('click', () => {
  speech.stopSpeaking();
  state.selectedDestinationId = 'ooty';
  state.selectedAttractionId = DESTINATIONS[0].attractions[0].id;
  state.lastIntent = null;
  state.messages = [
    {
      role: 'ai',
      text: 'Context reset! Ask me about Ooty, Kodaikanal, Munnar, Yercaud, Kanyakumari, or Coimbatore.'
    }
  ];
  setVoiceVisual('idle', 'Ready');
  renderAll();
});

voiceInputForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = voiceTextInput.value.trim();
  if (!val) return;
  voiceTextInput.value = '';
  handleConversationTurn(val, true);
});

mobileVoiceToggle.addEventListener('click', () => {
  voiceDock.classList.toggle('collapsed-mobile');
  voiceDock.scrollIntoView({ behavior: 'smooth' });
});

renderAll();

