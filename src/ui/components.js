import { DESTINATIONS, ACCOMMODATIONS, getSimulatedRoutes } from '../data/travelData.js';
import { t } from './i18n.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderSouthIndiaMap(selectedId, lang) {
  const pins = DESTINATIONS.map((d) => {
    const active = d.id === selectedId;
    const label = lang === 'ta-IN' ? d.tamilName.split('(')[0].trim() : d.name;
    return `
      <g class="map-pin" data-select-dest="${d.id}" transform="translate(${d.mapCoords.x}, ${d.mapCoords.y})">
        <circle r="${active ? 11 : 7}" fill="${active ? '#f59e0b' : '#34d399'}" stroke="#ffffff" stroke-width="2.5"></circle>
        <text x="14" y="4" fill="#ffffff" font-size="11.5" font-weight="${active ? '800' : '600'}">${escapeHtml(label)}</text>
      </g>
    `;
  }).join('');

  return `
    <div class="mini-map-box">
      <div style="font-size:0.75rem;color:#d1fae5;font-weight:700;margin-bottom:4px;">${escapeHtml(t(lang, 'mapCaption'))}</div>
      <svg viewBox="0 0 360 380" style="width:100%;height:auto;display:block;">
        <path d="M90 35 L285 45 L305 160 L255 270 L205 360 L145 315 L105 220 L70 120 Z"
          fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)" stroke-width="2" />
        ${pins}
      </svg>
    </div>
  `;
}

function renderAttractionMap(dest, selectedAttractionId) {
  const pins = dest.attractions.map((att, idx) => {
    const active = att.id === selectedAttractionId;
    return `
      <g class="map-pin" data-select-att="${att.id}" transform="translate(${att.mapPos.x}, ${att.mapPos.y})">
        <circle r="${active ? 11 : 8}" fill="${active ? '#d97706' : '#0f513d'}" stroke="#ffffff" stroke-width="2"></circle>
        <text x="0" y="3.5" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="700">${idx + 1}</text>
        <text x="13" y="4" fill="#16241f" font-size="11" font-weight="${active ? '800' : '600'}">${escapeHtml(att.name.split('(')[0].trim())}</text>
      </g>
    `;
  }).join('');

  return `
    <div class="mini-map-light">
      <div class="section-head" style="margin-bottom:8px;">
        <strong style="font-size:0.86rem;">🗺️ ${escapeHtml(dest.name)} Attraction Map (Demo Coordinates)</strong>
        <span style="font-size:0.76rem;color:var(--muted);">Tap any pin for details</span>
      </div>
      <svg viewBox="0 0 420 260" style="width:100%;max-height:220px;display:block;background:#e5f2ec;border-radius:12px;">
        <path d="M30 200 Q140 120 230 165 T390 110" stroke="#99d5bd" stroke-width="4" fill="none" stroke-dasharray="6 4"/>
        ${pins}
      </svg>
    </div>
  `;
}

export function renderDiscoverView(state) {
  const lang = state.language;
  const isTa = lang === 'ta-IN';
  const query = (state.searchQuery || '').trim().toLowerCase();
  const filteredDests = query
    ? DESTINATIONS.filter((d) =>
        d.name.toLowerCase().includes(query) ||
        d.tamilName.toLowerCase().includes(query) ||
        d.region.toLowerCase().includes(query) ||
        d.tagline.toLowerCase().includes(query) ||
        d.attractions.some((a) => a.name.toLowerCase().includes(query))
      )
    : DESTINATIONS;

  const featuredAttractions = DESTINATIONS.flatMap((d) =>
    d.attractions.filter((a) => a.isFamous).slice(0, 1).map((a) => ({ dest: d, att: a }))
  );

  return `
    <section class="hero-banner">
      <div>
        <span class="hero-eyebrow">${escapeHtml(t(lang, 'heroEyebrow'))}</span>
        <h1>${escapeHtml(t(lang, 'heroTitle'))}</h1>
        <p>${escapeHtml(t(lang, 'heroSub'))}</p>
        <div class="hero-actions">
          <button class="btn btn-amber" id="heroSpeakBtn">${escapeHtml(t(lang, 'heroSpeakCta'))}</button>
          <button class="btn btn-soft" data-voice-sample="${isTa ? 'ஊட்டிக்கு 2 நாள் பயண திட்டம்' : 'Plan a two-day trip to Ooty'}">${escapeHtml(t(lang, 'heroTryCta'))}</button>
        </div>
      </div>
      ${renderSouthIndiaMap(state.selectedDestinationId, lang)}
    </section>

    <section class="card">
      <div class="section-head">
        <div>
          <h2>${escapeHtml(t(lang, 'popularDestTitle'))}</h2>
          <span style="font-size:0.84rem;color:var(--muted);">${escapeHtml(t(lang, 'popularDestSub'))}</span>
        </div>
      </div>
      <div class="search-row">
        <input type="search" class="search-input" id="destSearchInput" value="${escapeHtml(state.searchQuery)}" placeholder="${escapeHtml(t(lang, 'searchPlaceholder'))}" />
        <button class="btn btn-primary" id="destSearchAskBtn">${escapeHtml(t(lang, 'askAiBtn'))}</button>
      </div>
      <div class="grid-3" style="margin-top:16px;">
        ${filteredDests.map((d) => `
          <article class="dest-card" data-open-dest="${d.id}">
            <img src="${d.heroImage}" alt="${escapeHtml(d.name)}" />
            <div class="dest-card-body">
              <span class="dest-region">${escapeHtml(d.region)}</span>
              <h3>${escapeHtml(isTa ? d.tamilName : d.name)} <span style="font-size:0.8rem;font-weight:500;color:var(--muted);">• ${escapeHtml(isTa ? d.name : d.tamilName)}</span></h3>
              <div class="dest-tagline">${escapeHtml(isTa ? d.tamilTagline : d.tagline)}</div>
              <div class="dest-meta-row">
                <span>⛰️ ${escapeHtml(d.elevation)}</span>
                <span>📍 ${d.attractions.length} ${isTa ? 'இடங்கள்' : 'Places'}</span>
              </div>
            </div>
          </article>
        `).join('') || `<p>${isTa ? 'தேடிய இடங்கள் கிடைக்கவில்லை.' : 'No destinations matched your search.'}</p>`}
      </div>
    </section>

    <section class="card">
      <div class="section-head">
        <h2>${escapeHtml(t(lang, 'featuredTitle'))}</h2>
        <span class="badge badge-amber">${escapeHtml(t(lang, 'sampleBadge'))}</span>
      </div>
      <div class="grid-3">
        ${featuredAttractions.map(({ dest, att }) => `
          <article class="att-card" data-open-att="${dest.id}:${att.id}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-green">${escapeHtml(isTa ? dest.tamilName : dest.name)}</span>
              <span style="font-size:0.75rem;color:var(--muted);">${escapeHtml(att.duration)}</span>
            </div>
            <h3 style="margin:2px 0;font-size:1rem;">${escapeHtml(isTa ? att.tamilName : att.name)}</h3>
            <p style="margin:0;font-size:0.83rem;color:var(--muted);">${escapeHtml(isTa ? att.tamilSummary : att.shortDesc)}</p>
            <div style="margin-top:auto;font-size:0.76rem;color:var(--primary);font-weight:700;">${escapeHtml(t(lang, 'exploreAsk'))}</div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="card">
      <div class="section-head">
        <h2>${escapeHtml(t(lang, 'experiencesTitle'))}</h2>
      </div>
      <div class="grid-3">
        <div class="att-card" data-voice-sample="${isTa ? 'ஊட்டி இடங்கள் காட்டு' : 'Show me tourist places in Ooty'}">
          <span class="badge badge-amber">${isTa ? 'குரல் 1' : 'Voice Flow 1'}</span>
          <h3 style="margin:0;font-size:0.98rem;">${isTa ? 'நீலகிரி மலை ரயில் & ஊட்டி' : 'Nilgiri Toy Train & Mist'}</h3>
          <p style="margin:0;font-size:0.83rem;color:var(--muted);">${isTa ? 'கேளுங்கள்: "ஊட்டி இடங்கள் காட்டு" பிறகு "பிரபலமான இடங்கள்".' : 'Say: "Show me tourist places in Ooty" then "Show me famous places".'}</p>
        </div>
        <div class="att-card" data-voice-sample="${isTa ? 'ஊட்டி ஏரி அருகே தங்கும் இடம்' : 'I need a homestay near Ooty Lake under ₹2,000'}">
          <span class="badge badge-amber">${isTa ? 'குரல் 2' : 'Voice Flow 2'}</span>
          <h3 style="margin:0;font-size:0.98rem;">${isTa ? 'ஏரி அருகே தங்குமிடம்' : 'Lakeside Homestay Finder'}</h3>
          <p style="margin:0;font-size:0.83rem;color:var(--muted);">${isTa ? 'கேளுங்கள்: "ஊட்டி ஏரி அருகே தங்கும் இடம்" பிறகு "மலிவானது காட்டு".' : 'Say: "I need a homestay near Ooty Lake under ₹2,000" then "Show me the cheapest one".'}</p>
        </div>
        <div class="att-card" data-voice-sample="${isTa ? 'கோயம்புத்தூரிலிருந்து ஊட்டி எப்படி போவது?' : 'How can I reach Ooty from Coimbatore?'}">
          <span class="badge badge-amber">${isTa ? 'குரல் 3' : 'Voice Flow 3'}</span>
          <h3 style="margin:0;font-size:0.98rem;">${isTa ? 'வழித்தட உதவியாளர்' : 'Smart Route Companion'}</h3>
          <p style="margin:0;font-size:0.83rem;color:var(--muted);">${isTa ? 'கேளுங்கள்: "கோயம்புத்தூரிலிருந்து ஊட்டி எப்படி போவது?"' : 'Say: "How can I reach Ooty from Coimbatore?" for Bus, Train & Taxi options.'}</p>
        </div>
      </div>
    </section>
  `;
}

export function renderAttractionsView(state) {
  const dest = DESTINATIONS.find((d) => d.id === state.selectedDestinationId) || DESTINATIONS[0];
  const cat = state.attractionCategory || 'all';
  const filtered = cat === 'all'
    ? dest.attractions
    : cat === 'famous'
      ? dest.attractions.filter((a) => a.isFamous)
      : dest.attractions.filter((a) => a.category === cat);
  const selectedAtt = dest.attractions.find((a) => a.id === state.selectedAttractionId) || filtered[0] || dest.attractions[0];

  const categories = [
    { id: 'all', label: 'All Places' },
    { id: 'famous', label: '⭐ Famous' },
    { id: 'gardens', label: '🌿 Gardens' },
    { id: 'lakes', label: '🚣 Lakes' },
    { id: 'viewpoints', label: '⛰️ Viewpoints' },
    { id: 'heritage', label: '🏛️ Heritage' },
    { id: 'nature', label: '🦌 Nature' }
  ];

  return `
    <section class="dest-hero-card">
      <img src="${dest.heroImage}" alt="${escapeHtml(dest.name)}" />
      <div class="dest-hero-info">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;">
          <div>
            <span class="badge badge-green">${escapeHtml(dest.region)}</span>
            <h1 style="margin:6px 0 2px;font-size:1.55rem;">${escapeHtml(dest.name)} <span style="font-weight:500;font-size:1rem;color:var(--muted);">(${escapeHtml(dest.tamilName)})</span></h1>
          </div>
          <select id="destSwitcher" aria-label="Switch destination" style="padding:7px 12px;border-radius:10px;border:1px solid var(--border);font-weight:600;">
            ${DESTINATIONS.map((d) => `<option value="${d.id}" ${d.id === dest.id ? 'selected' : ''}>${escapeHtml(d.name)}</option>`).join('')}
          </select>
        </div>
        <p style="margin:0;font-size:0.9rem;color:var(--muted);">${escapeHtml(state.language === 'ta-IN' ? dest.tamilSummary : dest.summary)}</p>
        <div class="pill-row">
          <span class="badge badge-gray">⛰️ Elevation: ${escapeHtml(dest.elevation)}</span>
          <span class="badge badge-gray">🌤️ ${escapeHtml(dest.climate)}</span>
          <span class="badge badge-gray">📅 Best: ${escapeHtml(dest.bestTime)}</span>
        </div>
        <div class="hero-actions" style="margin-top:4px;">
          <button class="btn btn-primary btn-sm" data-voice-sample="How can I reach ${escapeHtml(dest.name)} from Coimbatore?">🚌 How to Reach</button>
          <button class="btn btn-amber btn-sm" data-voice-sample="Plan a two-day trip to ${escapeHtml(dest.name)}">🗓️ Plan 2-Day Trip</button>
          <button class="btn btn-soft btn-sm" data-voice-sample="Find homestays in ${escapeHtml(dest.name)}">🏡 Nearby Stays</button>
        </div>
      </div>
    </section>

    ${renderAttractionMap(dest, selectedAtt?.id)}

    <section class="card">
      <div class="section-head">
        <h2>Attractions in ${escapeHtml(dest.name)}</h2>
        <div class="pill-row">
          ${categories.map((c) => `
            <button class="pill ${cat === c.id ? 'active' : ''}" data-att-cat="${c.id}">${c.label}</button>
          `).join('')}
        </div>
      </div>

      <div class="grid-2">
        ${filtered.map((att) => `
          <article class="att-card ${selectedAtt?.id === att.id ? 'selected' : ''}" data-select-att="${att.id}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-green">${escapeHtml(att.category.toUpperCase())}</span>
              <span style="font-size:0.76rem;color:var(--muted);">⏱️ ${escapeHtml(att.duration)}</span>
            </div>
            <h3 style="margin:2px 0;font-size:1.05rem;">${escapeHtml(att.name)}</h3>
            <div style="font-size:0.78rem;color:var(--muted);">${escapeHtml(att.tamilName)}</div>
            <p style="margin:0;font-size:0.84rem;">${escapeHtml(att.shortDesc)}</p>
            <div style="font-size:0.78rem;color:var(--primary);font-weight:600;">🎟️ ${escapeHtml(att.entryFee)}</div>
          </article>
        `).join('') || '<p>No attractions in this category yet. Click "All Places".</p>'}
      </div>
    </section>

    ${selectedAtt ? `
      <section class="card detail-panel" id="attractionDetailCard">
        <div class="section-head">
          <div>
            <span class="badge badge-amber">Selected Attraction Deep Dive</span>
            <h2 style="margin-top:6px;">${escapeHtml(selectedAtt.name)}</h2>
          </div>
          <button class="btn btn-amber btn-sm" data-voice-sample="What is special about ${escapeHtml(selectedAtt.name)}?">
            🎙️ Hear AI Explain This
          </button>
        </div>

        <p style="margin:0 0 8px;"><strong>Why it’s famous:</strong> ${escapeHtml(selectedAtt.whyFamous)}</p>
        <p style="margin:0;color:var(--muted);font-size:0.9rem;"><strong>Cultural &amp; Historical Significance:</strong> ${escapeHtml(selectedAtt.historySignificance)}</p>

        <div class="detail-facts">
          <div class="fact-box"><strong>Opening Hours (Sample)</strong>${escapeHtml(selectedAtt.hours)}</div>
          <div class="fact-box"><strong>Entry Fee (Sample)</strong>${escapeHtml(selectedAtt.entryFee)}</div>
          <div class="fact-box"><strong>Recommended Duration</strong>${escapeHtml(selectedAtt.duration)}</div>
          <div class="fact-box"><strong>Local Access</strong>${escapeHtml(selectedAtt.localAccess)}</div>
        </div>

        <div style="font-size:0.85rem;margin-bottom:12px;">
          <strong>Nearby Attractions:</strong> ${selectedAtt.nearby.map((n) => `<span class="facility-tag">${escapeHtml(n)}</span>`).join(' ')}
        </div>

        <div class="hero-actions">
          <button class="btn btn-primary btn-sm" data-reach-att="${selectedAtt.id}">🚗 How to Reach Here</button>
          <button class="btn btn-soft btn-sm" data-stays-near="${escapeHtml(selectedAtt.name)}">🏡 Stays Near Here</button>
          <button class="btn btn-soft btn-sm" data-add-plan="${selectedAtt.id}">➕ Add to Day 1 Planner</button>
        </div>
      </section>
    ` : ''}
  `;
}

export function renderTransportView(state) {
  const lang = state.language;
  const dest = DESTINATIONS.find((d) => d.id === (state.transportDestinationId || state.selectedDestinationId)) || DESTINATIONS[0];
  const att = dest.attractions.find((a) => a.id === state.transportAttractionId) || null;
  const origin = state.transportOrigin || 'Coimbatore';
  const routeData = getSimulatedRoutes(origin, dest, att);

  return `
    <div class="demo-banner">
      ${escapeHtml(t(lang, 'demoTransportBanner'))}
    </div>

    <section class="card">
      <div class="section-head">
        <div>
          <h2>${escapeHtml(t(lang, 'transportTitle'))}</h2>
          <span style="font-size:0.85rem;color:var(--muted);">Route: <strong>${escapeHtml(routeData.routeTitle)}</strong></span>
        </div>
        <button class="btn btn-amber btn-sm" data-voice-sample="${lang === 'ta-IN' ? `${origin}லிருந்து ${dest.name} எப்படி போவது?` : `How can I reach ${escapeHtml(dest.name)} from ${escapeHtml(origin)}?`}">
          ${escapeHtml(t(lang, 'speakRouteBtn'))}
        </button>
      </div>

      <form class="filter-bar" id="transportForm">
        <label style="font-size:0.82rem;font-weight:700;">From:</label>
        <input type="text" id="transportOriginInput" value="${escapeHtml(origin)}" placeholder="e.g. Coimbatore, Chennai, Madurai" />
        <label style="font-size:0.82rem;font-weight:700;">To:</label>
        <select id="transportDestSelect">
          ${DESTINATIONS.map((d) => `<option value="${d.id}" ${d.id === dest.id ? 'selected' : ''}>${escapeHtml(d.name)}</option>`).join('')}
        </select>
        <select id="transportAttSelect">
          <option value="">Town Center (All of ${escapeHtml(dest.name)})</option>
          ${dest.attractions.map((a) => `<option value="${a.id}" ${att?.id === a.id ? 'selected' : ''}>${escapeHtml(a.name)}</option>`).join('')}
        </select>
        <button type="submit" class="btn btn-primary btn-sm">${escapeHtml(t(lang, 'findRoutesBtn'))}</button>
      </form>

      ${routeData.localTip ? `
        <div style="margin-top:12px;padding:10px 12px;background:var(--primary-soft);border-radius:10px;font-size:0.84rem;">
          <strong>Last-mile tip for ${escapeHtml(att.name)}:</strong> ${escapeHtml(routeData.localTip)}
        </div>
      ` : ''}

      <div class="grid-2" style="margin-top:16px;">
        ${routeData.options.map((opt) => `
          <article class="transport-card ${opt.recommended ? 'recommended' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge ${opt.recommended ? 'badge-green' : 'badge-gray'}">
                ${opt.mode === 'Bus' ? '🚌' : opt.mode === 'Train' ? '🚂' : opt.mode === 'Taxi' ? '🚕' : '🛺'} ${escapeHtml(opt.mode)}
              </span>
              ${opt.recommended ? '<span class="badge badge-amber">★ Recommended Option</span>' : ''}
            </div>
            <h3 style="margin:4px 0 0;font-size:1.02rem;">${escapeHtml(opt.operator)}</h3>
            <div class="price-big">${escapeHtml(opt.fare)} <span style="font-size:0.75rem;font-weight:500;color:var(--muted);">approx. sample fare</span></div>
            <div style="font-size:0.84rem;display:grid;grid-template-columns:1fr 1fr;gap:6px;">
              <div><strong>Departs:</strong> ${escapeHtml(opt.departure)}</div>
              <div><strong>Arrives:</strong> ${escapeHtml(opt.arrival)}</div>
              <div><strong>Duration:</strong> ${escapeHtml(opt.duration)}</div>
              <div><strong>Status:</strong> ${escapeHtml(opt.availability)}</div>
            </div>
            <p style="margin:4px 0 0;font-size:0.8rem;color:var(--muted);">${escapeHtml(opt.note)}</p>
          </article>
        `).join('')}
      </div>
    </section>
  `;
}

export function renderStaysView(state) {
  const lang = state.language;
  const filters = state.stayFilters || {
    destinationId: state.selectedDestinationId,
    type: 'All',
    maxBudget: 6000,
    nearAttraction: ''
  };
  const dest = DESTINATIONS.find((d) => d.id === filters.destinationId) || DESTINATIONS[0];

  let stays = state.lastStayResults?.length && state.stayFiltersDirtyByAI
    ? state.lastStayResults
    : ACCOMMODATIONS.filter((s) => {
        if (s.destinationId !== dest.id) return false;
        if (filters.type !== 'All' && s.type !== filters.type) return false;
        if (s.pricePerNight > filters.maxBudget) return false;
        if (filters.nearAttraction && s.nearAttraction.toLowerCase() !== filters.nearAttraction.toLowerCase()) return false;
        return true;
      });

  const compared = ACCOMMODATIONS.filter((s) => (state.compareStayIds || []).includes(s.id));

  return `
    <div class="demo-banner">
      ${escapeHtml(t(lang, 'demoStayBanner'))}
    </div>

    <section class="card">
      <div class="section-head">
        <div>
          <h2>${escapeHtml(t(lang, 'staysTitle'))}</h2>
          <span style="font-size:0.84rem;color:var(--muted);">${lang === 'ta-IN' ? 'கேளுங்கள்: "ஊட்டி ஏரி அருகே தங்கும் இடம்" அல்லது "மலிவானது காட்டு"' : 'Try voice: "I need a homestay near Ooty Lake under ₹2,000" or "Show me the cheapest one"'}</span>
        </div>
        <button class="btn btn-soft btn-sm" id="clearStayFiltersBtn">${escapeHtml(t(lang, 'resetFiltersBtn'))}</button>
      </div>

      <div class="filter-bar">
        <select id="stayDestFilter">
          ${DESTINATIONS.map((d) => `<option value="${d.id}" ${d.id === dest.id ? 'selected' : ''}>${escapeHtml(d.name)}</option>`).join('')}
        </select>
        <select id="stayTypeFilter">
          ${['All', 'Homestay', 'Hotel', 'Resort', 'Budget'].map((t) => `<option value="${t}" ${filters.type === t ? 'selected' : ''}>${t === 'All' ? 'All Property Types' : t}</option>`).join('')}
        </select>
        <label style="font-size:0.82rem;font-weight:700;">
          Max ₹${Number(filters.maxBudget).toLocaleString('en-IN')}/night:
          <input type="range" id="stayBudgetFilter" min="1000" max="6000" step="250" value="${filters.maxBudget}" />
        </label>
        ${filters.nearAttraction ? `<span class="badge badge-amber">Near: ${escapeHtml(filters.nearAttraction)}</span>` : ''}
      </div>

      <div class="grid-2" style="margin-top:16px;">
        ${stays.map((s) => {
          const isCompared = (state.compareStayIds || []).includes(s.id);
          const isHighlighted = state.highlightStayId === s.id;
          return `
            <article class="stay-card ${isHighlighted ? 'highlighted' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="badge badge-green">${escapeHtml(s.type)}</span>
                <span class="badge badge-amber">★ ${s.rating} (Sample)</span>
              </div>
              <h3 style="margin:2px 0;font-size:1.06rem;">${escapeHtml(s.name)}</h3>
              <div style="font-size:0.82rem;color:var(--muted);">📍 ${escapeHtml(s.location)} • ${s.distanceKm} km from ${escapeHtml(s.nearAttraction)}</div>
              <p style="margin:0;font-size:0.84rem;">${escapeHtml(s.highlight)}</p>
              <div class="facility-tags">
                ${s.facilities.map((f) => `<span class="facility-tag">${escapeHtml(f)}</span>`).join('')}
              </div>
              <div style="margin-top:auto;padding-top:8px;display:flex;justify-content:space-between;align-items:center;">
                <div class="price-big">₹${s.pricePerNight.toLocaleString('en-IN')} <span style="font-size:0.75rem;font-weight:500;color:var(--muted);">/ night</span></div>
                <button class="btn ${isCompared ? 'btn-primary' : 'btn-soft'} btn-sm" data-toggle-compare="${s.id}">
                  ${isCompared ? '✓ Comparing' : '+ Compare'}
                </button>
              </div>
            </article>
          `;
        }).join('') || '<p>No sample properties match those exact filters. Try raising the max budget or clicking Reset Filters.</p>'}
      </div>
    </section>

    ${compared.length >= 2 ? `
      <section class="card">
        <div class="section-head">
          <h3>Side-by-Side Stay Comparison</h3>
          <button class="btn btn-soft btn-sm" id="clearCompareBtn">Clear Comparison</button>
        </div>
        <div style="overflow-x:auto;">
          <table class="compare-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Sample Price / Night</th>
                <th>Rating</th>
                <th>Distance to Landmark</th>
                <th>Facilities</th>
              </tr>
            </thead>
            <tbody>
              ${compared.map((c) => `
                <tr>
                  <td><strong>${escapeHtml(c.name)}</strong></td>
                  <td>${escapeHtml(c.type)}</td>
                  <td>₹${c.pricePerNight.toLocaleString('en-IN')}</td>
                  <td>★ ${c.rating}</td>
                  <td>${c.distanceKm} km from ${escapeHtml(c.nearAttraction)}</td>
                  <td>${escapeHtml(c.facilities.join(', '))}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    ` : ''}
  `;
}

export function renderPlannerView(state) {
  const lang = state.language;
  const plan = state.itinerary;
  const dest = DESTINATIONS.find((d) => d.id === plan.destinationId) || DESTINATIONS[0];

  return `
    <section class="card">
      <div class="section-head">
        <div>
          <span class="badge badge-green">${escapeHtml(t(lang, 'plannerBadge'))}</span>
          <h2 style="margin-top:6px;">${plan.daysCount}-Day Trip to ${escapeHtml(lang === 'ta-IN' ? dest.tamilName : dest.name)}</h2>
          <div style="font-size:0.85rem;color:var(--muted);">Estimated Sample Budget: <strong>${escapeHtml(plan.estimatedBudget)}</strong></div>
        </div>
        <div class="hero-actions">
          <select id="plannerDestSelect" style="padding:7px 11px;border-radius:10px;border:1px solid var(--border);font-weight:600;">
            ${DESTINATIONS.map((d) => `<option value="${d.id}" ${d.id === dest.id ? 'selected' : ''}>${escapeHtml(d.name)}</option>`).join('')}
          </select>
          ${[1, 2, 3].map((n) => `
            <button class="btn ${plan.daysCount === n ? 'btn-primary' : 'btn-soft'} btn-sm" data-plan-days="${n}">${n} Day${n > 1 ? 's' : ''}</button>
          `).join('')}
        </div>
      </div>

      <div class="demo-banner" style="margin-bottom:14px;">
        ${escapeHtml(t(lang, 'plannerVoiceTip'))}
      </div>

      <div class="grid-2">
        ${plan.days.map((dayObj) => `
          <article class="day-card">
            <div class="section-head" style="margin-bottom:10px;">
              <h3 style="margin:0;">Day ${dayObj.day}: ${escapeHtml(dayObj.title)}</h3>
              <span class="badge badge-amber">${dayObj.items.length} stops</span>
            </div>
            ${dayObj.items.map((item, idx) => `
              <div class="timeline-item">
                <div>
                  <div style="font-size:0.76rem;font-weight:700;color:var(--primary);">${escapeHtml(item.time)} • ${escapeHtml(item.duration)}</div>
                  <div style="font-weight:700;font-size:0.95rem;">${escapeHtml(item.title)}</div>
                  <div style="font-size:0.78rem;color:var(--muted);">🚕 ${escapeHtml(item.transport)} • ${escapeHtml(item.travelNote)}</div>
                </div>
                <button class="btn btn-soft btn-sm" data-remove-plan="${dayObj.day}:${idx}" title="Remove stop">✕</button>
              </div>
            `).join('') || '<p style="font-size:0.84rem;color:var(--muted);">No stops scheduled for this day yet.</p>'}
          </article>
        `).join('')}
      </div>
    </section>

    <section class="card">
      <h3 style="margin:0 0 10px;">Quick Add from ${escapeHtml(dest.name)}</h3>
      <div class="pill-row">
        ${dest.attractions.map((att) => `
          <button class="pill" data-quick-add-att="${att.id}">+ Day 1: ${escapeHtml(att.name)}</button>
        `).join('')}
      </div>
    </section>
  `;
}

