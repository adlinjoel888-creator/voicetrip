import {
  DESTINATIONS,
  ACCOMMODATIONS,
  getSimulatedRoutes,
  buildSampleItinerary
} from '../data/travelData.js';

const DEST_ALIASES = {
  ooty: ['ooty', 'udhagamandalam', 'otacamund', 'ஊட்டி', 'உதகமண்டலம்'],
  kodaikanal: ['kodaikanal', 'kodai', 'கொடைக்கானல்'],
  munnar: ['munnar', 'மூணாறு'],
  yercaud: ['yercaud', 'ஏற்காடு'],
  kanyakumari: ['kanyakumari', 'kanniyakumari', 'cape comorin', 'கன்னியாகுமரி'],
  coimbatore: ['coimbatore', 'kovai', 'கோயம்புத்தூர்', 'கோவை']
};

const CITY_ORIGIN_WORDS = [
  'coimbatore', 'chennai', 'madurai', 'salem', 'trichy', 'tiruchirappalli',
  'bengaluru', 'bangalore', 'kochi', 'ernakulam', 'erode', 'tirunelveli', 'mysuru', 'mysore',
  'கோயம்புத்தூர்', 'கோவை', 'சென்னை', 'மதுரை', 'சேலம்', 'திருச்சி'
];

const TAMIL_CITY_MAP = {
  'கோயம்புத்தூர்': 'Coimbatore',
  'கோவை': 'Coimbatore',
  'சென்னை': 'Chennai',
  'மதுரை': 'Madurai',
  'சேலம்': 'Salem',
  'திருச்சி': 'Trichy'
};

const TAMIL_ATTRACTION_KEYWORDS = [
  { key: 'தொட்டபெட்டா', match: 'doddabetta' },
  { key: 'தாவரவியல்', match: 'botanical' },
  { key: 'ஊட்டி ஏரி', match: 'ooty-lake' },
  { key: 'ரோஜா', match: 'rose-garden' },
  { key: 'மலை ரயில்', match: 'nilgiri-mountain-railway' },
  { key: 'தேயிலை', match: 'tea' },
  { key: 'கொடைக்கானல் ஏரி', match: 'kodai-lake' },
  { key: 'கோக்கர்ஸ்', match: 'coakers' },
  { key: 'பில்லர்', match: 'pillar' },
  { key: 'விவேகானந்தர்', match: 'vivekananda' },
  { key: 'திருவள்ளுவர்', match: 'thiruvalluvar' },
  { key: 'ஆதியோகி', match: 'adiyogi' },
  { key: 'மருதமலை', match: 'marudhamalai' },
  { key: 'மரகத ஏரி', match: 'emerald-lake' }
];

const CATEGORY_MAP = [
  { key: 'gardens', words: ['garden', 'gardens', 'rose', 'botanical', 'flower', 'பூங்கா'] },
  { key: 'lakes', words: ['lake', 'lakes', 'boating', 'dam', 'water', 'ஏரி', 'படகு'] },
  { key: 'viewpoints', words: ['viewpoint', 'viewpoints', 'peak', 'sunrise', 'sunset', 'hill', 'rocks', 'point', 'சிகரம்', 'காட்சி'] },
  { key: 'heritage', words: ['historical', 'heritage', 'temple', 'palace', 'train', 'railway', 'museum', 'statue', 'memorial', 'tea factory', 'வரலாறு', 'கோவில்', 'ரயில்'] },
  { key: 'nature', words: ['nature', 'wildlife', 'park', 'forest', 'வனவிலங்கு'] }
];

function findDestinationInText(text) {
  const lower = text.toLowerCase();
  for (const [destId, aliases] of Object.entries(DEST_ALIASES)) {
    if (aliases.some((alias) => lower.includes(alias))) {
      return DESTINATIONS.find((d) => d.id === destId) || null;
    }
  }
  return null;
}

function findAttractionInText(text, currentDest = null) {
  const lower = text.toLowerCase();

  // Check pronoun/contextual references like "the lake", "that peak", "the garden", "this place"
  if (currentDest) {
    if (/\b(the lake|that lake|lake)\b/i.test(lower) || lower.includes('ஏரி')) {
      const lakeAtt = currentDest.attractions.find((a) => a.category === 'lakes');
      if (lakeAtt) return { destination: currentDest, attraction: lakeAtt };
    }
    if (/\b(the peak|that peak|highest peak)\b/i.test(lower) || lower.includes('சிகரம்')) {
      const peakAtt = currentDest.attractions.find((a) => a.id.includes('peak') || a.category === 'viewpoints');
      if (peakAtt) return { destination: currentDest, attraction: peakAtt };
    }
  }

  for (const tk of TAMIL_ATTRACTION_KEYWORDS) {
    if (lower.includes(tk.key)) {
      const scope = currentDest ? [currentDest, ...DESTINATIONS] : DESTINATIONS;
      for (const dest of scope) {
        const hit = dest.attractions.find((a) => a.id.includes(tk.match) || a.name.toLowerCase().includes(tk.match));
        if (hit) return { destination: dest, attraction: hit };
      }
    }
  }

  // Search current destination first, then all destinations
  const ordered = currentDest
    ? [currentDest, ...DESTINATIONS.filter((d) => d.id !== currentDest.id)]
    : DESTINATIONS;

  for (const dest of ordered) {
    for (const att of dest.attractions) {
      const attLower = att.name.toLowerCase();
      const keywords = attLower
        .replace(/[()&]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length > 3 && !['park', 'walk', 'road', 'near', 'from'].includes(w));

      if (lower.includes(attLower) || lower.includes(att.tamilName)) {
        return { destination: dest, attraction: att };
      }
      // Strong 2-word or unique keyword match (e.g., "doddabetta", "botanical", "vivekananda", "adiyogi", "eravikulam", "coaker", "pillar")
      const strongWords = keywords.filter((w) => !['government', 'mountain', 'national', 'statue', 'temple', 'garden', 'museum'].includes(w));
      if (strongWords.some((w) => lower.includes(w))) {
        return { destination: dest, attraction: att };
      }
    }
  }
  return null;
}

function extractBudget(text) {
  const cleaned = text.replace(/,/g, '');
  const match = cleaned.match(/(?:under|below|less than|within|max|budget|₹|rs\.?)\s*(\d{3,5})/i) || cleaned.match(/(\d{3,5})\s*(?:rupees|rs|₹|or less)/i);
  return match ? parseInt(match[1], 10) : null;
}

function extractStayType(text) {
  const lower = text.toLowerCase();
  if (lower.includes('homestay') || lower.includes('home stay') || lower.includes('தங்கும்')) return 'Homestay';
  if (lower.includes('resort')) return 'Resort';
  if (lower.includes('budget') || lower.includes('dorm') || lower.includes('cheap')) return 'Budget';
  if (lower.includes('hotel')) return 'Hotel';
  return 'All';
}

function extractDays(text) {
  const lower = text.toLowerCase();
  if (/\b(one|1)\b/.test(lower)) return 1;
  if (/\b(two|2|couple)\b/.test(lower)) return 2;
  if (/\b(three|3)\b/.test(lower)) return 3;
  return 2;
}

function extractOriginAndDestination(text, fallbackDest) {
  const lower = text.toLowerCase();
  let origin = null;
  let destination = null;

  // Match "from X to Y" or "reach Y from X"
  const fromTo = lower.match(/from\s+([a-z]+)\s+to\s+([a-z]+)/i);
  const reachFrom = lower.match(/(?:reach|go to|get to|travel to)\s+([a-z\s]+?)\s+from\s+([a-z]+)/i);

  if (fromTo) {
    origin = fromTo[1];
    destination = findDestinationInText(fromTo[2]) || fallbackDest;
  } else if (reachFrom) {
    destination = findDestinationInText(reachFrom[1]) || fallbackDest;
    origin = reachFrom[2];
  } else {
    for (const city of CITY_ORIGIN_WORDS) {
      if (lower.includes(`from ${city}`) || lower.includes(`${city}லிருந்து`) || lower.includes(`${city} இருந்து`)) {
        origin = TAMIL_CITY_MAP[city] || city;
        break;
      }
    }
    destination = findDestinationInText(text) || fallbackDest;
  }

  if (origin) {
    origin = origin.charAt(0).toUpperCase() + origin.slice(1);
  }
  return { origin, destination };
}

export function processUserQuery(rawText, state) {
  const text = (rawText || '').trim();
  const lower = text.toLowerCase();
  const isTamilMode = state.language === 'ta-IN' || /[\u0B80-\u0BFF]/.test(text);

  if (!text) {
    return {
      reply: isTamilMode ? 'தயவுசெய்து உங்கள் பயணக் கேள்வியைக் கேளுங்கள்.' : 'Please say or type what you would like to explore.',
      actions: []
    };
  }

  const currentDest = DESTINATIONS.find((d) => d.id === state.selectedDestinationId) || DESTINATIONS[0];
  const currentAtt = currentDest.attractions.find((a) => a.id === state.selectedAttractionId) || null;

  // 0. Language switching
  if ((/\b(tamil|தமிழ்|தமிழில்)\b/i.test(lower)) && /(speak|switch|change|use|பேசு|மாற்று|தமிழில்)/i.test(lower)) {
    return {
      reply: 'வணக்கம்! இனி நான் தமிழில் உதவுகிறேன். ஊட்டி, கொடைக்கானல், மூணாறு, ஏற்காடு, கன்னியாகுமரி அல்லது கோயம்புத்தூர் பற்றி கேட்கலாம்.',
      actions: [{ type: 'SET_LANGUAGE', language: 'ta-IN' }]
    };
  }
  if (/\benglish\b/i.test(lower) && /(speak|switch|change|use|ஆங்கிலம்)/i.test(lower)) {
    return {
      reply: 'Switched to English! Ask me about any South India destination, attraction, transport route, homestay, or trip plan.',
      actions: [{ type: 'SET_LANGUAGE', language: 'en-IN' }]
    };
  }

  // 1. Cheapest stay follow-up ("show me the cheapest one", "cheapest", "lowest price", "kammi")
  if (/(cheapest|lowest|most affordable|budget one|கம்மி|மலிவான)/i.test(lower) &&
      (state.activeView === 'stays' || state.lastIntent === 'stays' || /(stay|hotel|homestay|room|resort|one)/i.test(lower))) {
    const pool = state.lastStayResults?.length
      ? state.lastStayResults
      : ACCOMMODATIONS.filter((s) => s.destinationId === currentDest.id);
    const sorted = [...pool].sort((a, b) => a.pricePerNight - b.pricePerNight);
    const cheapest = sorted[0];
    if (cheapest) {
      const reply = isTamilMode
        ? `மிகக் குறைந்த விலையில் "${cheapest.name}" (${cheapest.type}) ₹${cheapest.pricePerNight}/இரவு விலையில் ${cheapest.nearAttraction} அருகே உள்ளது.`
        : `The most affordable option is ${cheapest.name} (${cheapest.type}) at ₹${cheapest.pricePerNight.toLocaleString('en-IN')}/night, located ${cheapest.distanceKm} km from ${cheapest.nearAttraction}.`;
      return {
        reply,
        actions: [
          { type: 'SET_VIEW', view: 'stays' },
          { type: 'SET_STAY_RESULTS', stays: sorted, highlightStayId: cheapest.id },
          { type: 'SET_LAST_INTENT', intent: 'stays' }
        ]
      };
    }
  }

  // 2. Modify itinerary via voice ("add X to day 1", "remove X")
  const addPlanMatch = lower.match(/\badd\s+(.+?)(?:\s+to\s+day\s*(\d))?$/i);
  if (addPlanMatch && (state.activeView === 'planner' || lower.includes('day') || lower.includes('itinerary') || lower.includes('plan'))) {
    const query = addPlanMatch[1];
    const targetDay = addPlanMatch[2] ? parseInt(addPlanMatch[2], 10) : 1;
    const found = findAttractionInText(query, currentDest);
    if (found) {
      const reply = isTamilMode
        ? `${found.attraction.name} உங்கள் நாள் ${targetDay} பயணத் திட்டத்தில் சேர்க்கப்பட்டது.`
        : `Added ${found.attraction.name} to Day ${targetDay} of your ${found.destination.name} itinerary.`;
      return {
        reply,
        actions: [
          { type: 'SELECT_DESTINATION', destinationId: found.destination.id },
          { type: 'ADD_ITINERARY_ITEM', attraction: found.attraction, dayNumber: targetDay },
          { type: 'SET_VIEW', view: 'planner' }
        ]
      };
    }
  }

  const removePlanMatch = lower.match(/\b(?:remove|delete|skip)\s+(.+?)(?:\s+from.*)?$/i);
  if (removePlanMatch && (state.activeView === 'planner' || state.itinerary)) {
    const itemQuery = removePlanMatch[1].trim();
    return {
      reply: isTamilMode
        ? `"${itemQuery}" உங்கள் பயணத் திட்டத்திலிருந்து நீக்கப்பட்டது.`
        : `Removed "${itemQuery}" from your itinerary if it was scheduled.`,
      actions: [
        { type: 'REMOVE_ITINERARY_ITEM', query: itemQuery },
        { type: 'SET_VIEW', view: 'planner' }
      ]
    };
  }

  // 3. Trip / Itinerary Planning ("Plan a two-day trip to Ooty", "itinerary for Munnar")
  if (/(plan\s+a|itinerary|day trip|days trip|trip to|பயண திட்டம்|திட்டம் போடு)/i.test(lower) && !/(how to reach|how can i reach)/i.test(lower)) {
    const dest = findDestinationInText(text) || currentDest;
    const days = extractDays(text);
    const itinerary = buildSampleItinerary(dest, days);
    const day1Summary = itinerary.days[0].items.map((i) => i.title).join(', ');
    const reply = isTamilMode
      ? `${dest.name}-க்கான ${days} நாள் பயணத் திட்டம் தயார்! முதல் நாள்: ${day1Summary}. மதிப்பிடப்பட்ட செலவு: ${itinerary.estimatedBudget}.`
      : `I've created a ${days}-day sample itinerary for ${dest.name}. Day 1 covers ${day1Summary}. Estimated budget is ${itinerary.estimatedBudget}. You can also say "Add Tea Factory to day 1" or "Remove Rose Garden" to customize it.`;

    return {
      reply,
      actions: [
        { type: 'SELECT_DESTINATION', destinationId: dest.id },
        { type: 'SET_ITINERARY', itinerary },
        { type: 'SET_VIEW', view: 'planner' },
        { type: 'SET_LAST_INTENT', intent: 'planner' }
      ]
    };
  }

  // 4. Transportation Queries ("How can I reach Ooty from Coimbatore?", "How do I reach the lake?", "bus to Kodaikanal")
  if (/(how can i reach|how do i reach|how to reach|how to get|reach|bus|train|taxi|cab|transport|route|வழி|பேருந்து|ரயில்|எப்படி போவது)/i.test(lower)) {
    const attMatch = findAttractionInText(text, currentDest);
    const { origin, destination } = extractOriginAndDestination(text, attMatch?.destination || currentDest);
    const dest = destination || currentDest;
    const att = attMatch?.attraction || (/(the lake|that lake|there|this place|it)/i.test(lower) ? currentAtt : null);
    const effectiveOrigin = origin || (att && !lower.includes('from') ? `${dest.name} Town Center` : state.transportOrigin || 'Coimbatore');
    const routeData = getSimulatedRoutes(effectiveOrigin, dest, att);
    const rec = routeData.options.find((o) => o.recommended) || routeData.options[0];

    const reply = isTamilMode
      ? `${routeData.routeTitle} செல்ல ${rec.mode} பரிந்துரைக்கப்படுகிறது (${rec.duration}, சுமார் ${rec.fare}). கீழே உள்ள அட்டவணையில் மாதிரி நேரங்களைப் பார்க்கவும்.`
      : `Here are simulated routes for ${routeData.routeTitle}. Recommended: ${rec.mode} (${rec.duration}, approx. ${rec.fare}, departs ${rec.departure}). Note: These are demonstration schedules.`;

    return {
      reply,
      actions: [
        { type: 'SELECT_DESTINATION', destinationId: dest.id },
        ...(att ? [{ type: 'SELECT_ATTRACTION', attractionId: att.id }] : []),
        { type: 'SET_TRANSPORT_QUERY', origin: effectiveOrigin, destinationId: dest.id, attractionId: att?.id || null, routeData },
        { type: 'SET_VIEW', view: 'transport' },
        { type: 'SET_LAST_INTENT', intent: 'transport' }
      ]
    };
  }

  // 5. Accommodation & Homestay Queries ("homestay near Ooty Lake under ₹2,000", "is there a homestay nearby?")
  if (/(hotel|hotels|homestay|homestays|home stay|resort|resorts|stay|stays|room|accommodation|lodge|தங்கும்|ஹோட்டல்)/i.test(lower)) {
    const attMatch = findAttractionInText(text, currentDest);
    const mentionedDest = findDestinationInText(text);
    const dest = attMatch?.destination || mentionedDest || currentDest;
    const nearAtt = attMatch?.attraction || (/nearby|near here|around it|around there|அருகே/i.test(lower) ? currentAtt : null);
    const maxPrice = extractBudget(text);
    const stayType = extractStayType(text);

    let results = ACCOMMODATIONS.filter((s) => s.destinationId === dest.id);
    if (stayType !== 'All') {
      const typed = results.filter((s) => s.type.toLowerCase() === stayType.toLowerCase());
      if (typed.length) results = typed;
    }
    if (nearAtt) {
      const nearMatches = results.filter((s) => s.nearAttraction.toLowerCase() === nearAtt.name.toLowerCase());
      if (nearMatches.length) results = nearMatches;
    }
    if (maxPrice) {
      results = results.filter((s) => s.pricePerNight <= maxPrice);
    }

    const filterLabel = [
      stayType !== 'All' ? stayType : 'Stays',
      `in ${dest.name}`,
      nearAtt ? `near ${nearAtt.name}` : '',
      maxPrice ? `under ₹${maxPrice.toLocaleString('en-IN')}` : ''
    ].filter(Boolean).join(' ');

    const reply = results.length
      ? isTamilMode
        ? `${filterLabel}: ${results.length} மாதிரி தங்குமிடங்கள் கிடைத்துள்ளன. சிறந்தது "${results[0].name}" (₹${results[0].pricePerNight}/இரவு).`
        : `I found ${results.length} sample option${results.length > 1 ? 's' : ''} for ${filterLabel}. Top pick: ${results[0].name} at ₹${results[0].pricePerNight.toLocaleString('en-IN')}/night (${results[0].distanceKm} km from ${results[0].nearAttraction}). Say "Show me the cheapest one" to sort by lowest price.`
      : `No sample stays matched "${filterLabel}". Try increasing your budget or ask for all stays in ${dest.name}.`;

    return {
      reply,
      actions: [
        { type: 'SELECT_DESTINATION', destinationId: dest.id },
        ...(nearAtt ? [{ type: 'SELECT_ATTRACTION', attractionId: nearAtt.id }] : []),
        {
          type: 'SET_STAY_FILTERS',
          filters: { destinationId: dest.id, type: stayType, maxBudget: maxPrice || 6000, nearAttraction: nearAtt?.name || '' },
          stays: results
        },
        { type: 'SET_VIEW', view: 'stays' },
        { type: 'SET_LAST_INTENT', intent: 'stays' }
      ]
    };
  }

  // 6. Specific Attraction Details ("What is special about Doddabetta Peak?", "Tell me about Ooty Lake")
  const specificAtt = findAttractionInText(text, currentDest);
  if (specificAtt && !/(near|homestay|hotel|reach|from|bus|train|taxi)/i.test(lower)) {
    const { destination, attraction } = specificAtt;
    const reply = isTamilMode
      ? `${attraction.tamilName} (${attraction.name}): ${attraction.tamilSummary} நேரம்: ${attraction.hours}. நுழைவு கட்டணம்: ${attraction.entryFee}.`
      : `${attraction.name} in ${destination.name}: ${attraction.whyFamous} ${attraction.historySignificance} Open ${attraction.hours}; sample entry ${attraction.entryFee}. You can ask "How do I reach it?" or "Find a homestay nearby."`;

    return {
      reply,
      actions: [
        { type: 'SELECT_DESTINATION', destinationId: destination.id },
        { type: 'SELECT_ATTRACTION', attractionId: attraction.id },
        { type: 'SET_VIEW', view: 'attractions' },
        { type: 'SET_LAST_INTENT', intent: 'attraction-detail' }
      ]
    };
  }

  // 7. Category or Famous Places filter ("Show me famous places", "gardens", "lakes", "viewpoints", "historical")
  const matchedCat = CATEGORY_MAP.find((c) => c.words.some((w) => lower.includes(w)));
  if (matchedCat || /(famous|popular|best places|top places|must visit|பிரபலமான)/i.test(lower)) {
    const dest = findDestinationInText(text) || currentDest;
    const category = matchedCat ? matchedCat.key : 'famous';
    const filtered = category === 'famous'
      ? dest.attractions.filter((a) => a.isFamous)
      : dest.attractions.filter((a) => a.category === category);
    const list = filtered.length ? filtered : dest.attractions;
    const names = list.slice(0, 4).map((a) => a.name).join(', ');

    const reply = isTamilMode
      ? `${dest.name}-ல் உள்ள ${category === 'famous' ? 'பிரபலமான' : category} இடங்கள்: ${names}. எந்த இடத்தைப் பற்றி விவரம் வேண்டும்?`
      : `Here are the ${category === 'famous' ? 'most famous' : category} attractions in ${dest.name}: ${names}. Tap or ask about any place for history, timings, and how to reach it.`;

    return {
      reply,
      actions: [
        { type: 'SELECT_DESTINATION', destinationId: dest.id },
        { type: 'SET_ATTRACTION_CATEGORY', category },
        { type: 'SET_VIEW', view: 'attractions' },
        { type: 'SET_LAST_INTENT', intent: 'attractions' }
      ]
    };
  }

  // 8. Destination Selection ("Show me tourist places in Ooty", "Show me Ooty", "Explore Kodaikanal")
  const mentionedDest = findDestinationInText(text);
  if (mentionedDest) {
    const reply = isTamilMode
      ? `${mentionedDest.tamilName} — ${mentionedDest.tamilTagline}. ${mentionedDest.tamilSummary} பூங்காக்கள், ஏரிகள், காட்சி முனைகள் அல்லது வரலாற்று இடங்களில் எதைப் பார்க்க விரும்புகிறீர்கள்?`
      : `${mentionedDest.name} (${mentionedDest.tagline}) has ${mentionedDest.attractions.length} curated attractions. Would you like to explore gardens, lakes, viewpoints, heritage sites, or just say "Show me famous places"?`;

    return {
      reply,
      actions: [
        { type: 'SELECT_DESTINATION', destinationId: mentionedDest.id },
        { type: 'SELECT_ATTRACTION', attractionId: null },
        { type: 'SET_ATTRACTION_CATEGORY', category: 'all' },
        { type: 'SET_VIEW', view: 'attractions' },
        { type: 'SET_LAST_INTENT', intent: 'destination' }
      ]
    };
  }

  // 9. Compare or Home navigation
  if (/(home|discover|all destinations|start over)/i.test(lower)) {
    return {
      reply: 'Back on the Discover page! Which South India destination would you like to explore—Ooty, Kodaikanal, Munnar, Yercaud, Kanyakumari, or Coimbatore?',
      actions: [{ type: 'SET_VIEW', view: 'discover' }]
    };
  }

  // 10. Helpful conversational fallback
  return {
    reply: isTamilMode
      ? `நான் இப்போது ${currentDest.tamilName} குறித்து உதவத் தயார். "பிரபலமான இடங்கள் காட்டு", "கோயம்புத்தூரிலிருந்து எப்படி செல்வது?" அல்லது "2 நாள் பயணத் திட்டம்" எனக் கேட்கலாம்.`
      : `I'm currently focused on ${currentDest.name}. Try asking: "Show me famous places", "What is special about ${currentDest.attractions[0].name}?", "How can I reach ${currentDest.name} from Coimbatore?", or "Plan a two-day trip to ${currentDest.name}".`,
    actions: []
  };
}

