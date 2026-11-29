// Simulated Demonstration Data for VoiceTrip – Your AI Travel Companion
// NOTE: All fares, schedules, entry fees, and accommodation availability are sample demo data.

export const DESTINATIONS = [
  {
    id: 'ooty',
    name: 'Ooty',
    tamilName: 'ஊட்டி (உதகமண்டலம்)',
    region: 'Nilgiris, Tamil Nadu',
    tagline: 'Queen of Hill Stations',
    tamilTagline: 'மலைகளின் ராணி',
    elevation: '2,240 m',
    bestTime: 'March – June, September – November',
    climate: '14°C – 22°C • Misty & Cool',
    heroImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Toy_train_ride_ooty.jpg?width=1600',
    mapCoords: { x: 122, y: 168 },
    summary:
      'Nestled in the Nilgiri Biosphere Reserve, Ooty charms visitors with rolling tea estates, colonial-era botanical gardens, misty mountain peaks, and the UNESCO-listed Nilgiri Mountain Railway.',
    tamilSummary:
      'நீலகிரி மலையில் அமைந்துள்ள ஊட்டி, தேயிலைத் தோட்டங்கள், தாவரவியல் பூங்கா, ஊட்டி ஏரி மற்றும் மலை ரயில் ஆகியவற்றால் புகழ்பெற்ற மலை வாசஸ்தலமாகும்.',
    experiences: [
      'Toy Train ride through misty Nilgiri tunnels',
      'Morning pedal boating on Ooty Lake',
      'Fresh chocolate & Nilgiri tea tasting'
    ],
    attractions: [
      {
        id: 'ooty-botanical-garden',
        name: 'Government Botanical Garden',
        tamilName: 'அரசு தாவரவியல் பூங்கா',
        category: 'gardens',
        isFamous: true,
        hours: '7:00 AM – 6:30 PM',
        entryFee: '₹50 Adult • ₹30 Child (Sample)',
        duration: '1.5 – 2 hours',
        shortDesc: '55-acre terraced garden established in 1848 featuring exotic ferns, orchids, and a 20-million-year-old fossilized tree trunk.',
        historySignificance:
          'Laid out in 1848 by architect William Graham McIvor under the Marquis of Tweeddale, this heritage garden preserves rare Nilgiri flora and Toda tribal cultural lawns.',
        whyFamous:
          'Famous for its 20-million-year-old fossilized tree, Italian terraced flower beds, and the annual Ooty Flower Show.',
        tamilSummary:
          '1848-ல் உருவாக்கப்பட்ட இந்தப் பூங்காவில் 20 மில்லியன் ஆண்டுகள் பழமையான மரப் படிமம் மற்றும் அரிய மலர்கள் உள்ளன.',
        nearby: ['Rose Garden', 'Ooty Lake', 'Tea Factory & Museum'],
        mapPos: { x: 210, y: 120 },
        localAccess: '2.5 km from Ooty Bus Stand (Auto ₹80–₹120 or Town Bus ₹15)'
      },
      {
        id: 'ooty-lake',
        name: 'Ooty Lake',
        tamilName: 'ஊட்டி ஏரி',
        category: 'lakes',
        isFamous: true,
        hours: '9:00 AM – 6:00 PM',
        entryFee: '₹20 Entry • Boating ₹250–₹550 (Sample)',
        duration: '1.5 hours',
        shortDesc: 'Scenic 65-acre artificial lake lined with eucalyptus trees, offering paddle boats, rowboats, cycling, and lakeside snacks.',
        historySignificance:
          'Constructed in 1824 by John Sullivan, the founder of modern Ooty, originally for irrigation before becoming the town’s signature leisure waterfront.',
        whyFamous:
          'Iconic boating spot surrounded by misty eucalyptus groves and mini-train rides for families.',
        tamilSummary:
          '1824-ல் ஜான் சல்லிவன் உருவாக்கிய ஊட்டி ஏரி, படகு சவாரி மற்றும் இயற்கை அழகிற்கு மிகவும் பிரபலமானது.',
        nearby: ['Thread Garden', 'Government Botanical Garden', 'Rose Garden'],
        mapPos: { x: 110, y: 175 },
        localAccess: '1.5 km from Ooty Railway Station (Auto ₹60–₹100 or 15-min walk)'
      },
      {
        id: 'doddabetta-peak',
        name: 'Doddabetta Peak',
        tamilName: 'தொட்டபெட்டா சிகரம்',
        category: 'viewpoints',
        isFamous: true,
        hours: '7:00 AM – 6:00 PM',
        entryFee: '₹20 Entry • Telescope House ₹10 (Sample)',
        duration: '1 – 1.5 hours',
        shortDesc: 'The highest mountain in the Nilgiris at 2,637 meters, featuring a telescope house with panoramic valley views.',
        historySignificance:
          'Its name means "Big Mountain" in Badaga. Located at the junction of the Eastern and Western Ghats, it offers sweeping views of Coimbatore plains and Mysore plateau.',
        whyFamous:
          'Highest viewpoint in the Nilgiris with dramatic cloud-level vistas and the iconic Telescope House.',
        tamilSummary:
          '2,637 மீட்டர் உயரமுள்ள நீலகிரியின் மிக உயர்ந்த சிகரம். தொலைநோக்கி இல்லம் மூலம் பள்ளத்தாக்கு காட்சிகளை காணலாம்.',
        nearby: ['Tea Factory & Museum', 'Government Botanical Garden'],
        mapPos: { x: 300, y: 85 },
        localAccess: '9 km from Ooty Town via Doddabetta Road (Shared Jeep ₹100 or Cab ₹500)'
      },
      {
        id: 'ooty-rose-garden',
        name: 'Government Rose Garden',
        tamilName: 'அரசு ரோஜா பூங்கா',
        category: 'gardens',
        isFamous: true,
        hours: '7:30 AM – 6:30 PM',
        entryFee: '₹40 Adult • ₹20 Child (Sample)',
        duration: '1 hour',
        shortDesc: 'Sprawling hillside garden on Elk Hill slopes displaying over 20,000 varieties of vibrant roses.',
        historySignificance:
          'Established in 1995 to commemorate the centenary of the Ooty Flower Show; honored with the Garden of Excellence Award by the World Federation of Rose Societies.',
        whyFamous:
          'One of India’s largest rose collections, featuring rare black and green roses on terraced hill slopes.',
        tamilSummary:
          '20,000-க்கும் மேற்பட்ட ரோஜா வகைகள் கொண்ட அழகிய மலைச்சரிவு பூங்கா.',
        nearby: ['Government Botanical Garden', 'Ooty Lake'],
        mapPos: { x: 195, y: 195 },
        localAccess: '3 km from Charing Cross (Auto ₹90–₹130)'
      },
      {
        id: 'nilgiri-mountain-railway',
        name: 'Nilgiri Mountain Railway',
        tamilName: 'நீலகிரி மலை ரயில்',
        category: 'heritage',
        isFamous: true,
        hours: '7:10 AM – 5:30 PM (Scheduled Departures)',
        entryFee: '₹150 – ₹600 per trip (Sample)',
        duration: '1 – 4.5 hours',
        shortDesc: 'Historic meter-gauge rack-and-pinion toy train climbing through 16 tunnels, 250 bridges, and lush forest curves.',
        historySignificance:
          'Completed in 1908 and inscribed as a UNESCO World Heritage Site in 2005, it remains one of the steepest mountain railways in Asia.',
        whyFamous:
          'UNESCO World Heritage toy train offering unforgettable views of viaducts, waterfalls, and tea valleys.',
        tamilSummary:
          'யுனெஸ்கோ உலக பாரம்பரிய சின்னமான நீலகிரி மலை ரயில், குகைகள் மற்றும் பாலங்கள் வழியாக செல்கிறது.',
        nearby: ['Ooty Lake', 'Coonoor Sims Park'],
        mapPos: { x: 140, y: 215 },
        localAccess: 'Departs from Ooty Railway Station (UAM) in town center'
      },
      {
        id: 'ooty-tea-factory',
        name: 'Tea Factory & Museum',
        tamilName: 'தேயிலை தொழிற்சாலை & அருங்காட்சியகம்',
        category: 'heritage',
        isFamous: false,
        hours: '9:00 AM – 6:30 PM',
        entryFee: '₹20 with complimentary tea sample',
        duration: '1 hour',
        shortDesc: 'Working orthodox & CTC tea factory overlooking Dodda Betta slopes with live tea-processing demos and tasting.',
        historySignificance:
          'Showcases over 150 years of Nilgiri tea craftsmanship introduced in the mid-19th century.',
        whyFamous:
          'Watch fresh tea leaves turn into aromatic Nilgiri dust & leaf tea and shop homemade chocolates nearby.',
        tamilSummary:
          'நீலகிரி தேயிலை தயாரிப்பு முறையை நேரடியாகப் பார்த்து சுவைக்கக்கூடிய அருங்காட்சியகம்.',
        nearby: ['Doddabetta Peak', 'Government Botanical Garden'],
        mapPos: { x: 265, y: 125 },
        localAccess: '4.5 km on Doddabetta Road (Auto ₹150 or Bus ₹20)'
      }
    ]
  },
  {
    id: 'kodaikanal',
    name: 'Kodaikanal',
    tamilName: 'கொடைக்கானல்',
    region: 'Dindigul, Tamil Nadu',
    tagline: 'Princess of Hill Stations',
    tamilTagline: 'மலைகளின் இளவரசி',
    elevation: '2,133 m',
    bestTime: 'April – June, September – October',
    climate: '13°C – 20°C • Pine Forests & Mist',
    heroImage: 'https://images.unsplash.com/photo-1772729756487-4f0169ee28e5?auto=format&fit=crop&w=1600&q=85',
    mapCoords: { x: 196, y: 244 },
    summary:
      'Set in the Palani Hills, Kodaikanal is known for its star-shaped lake, misty cliff walks like Coaker’s Walk, towering Pillar Rocks, and peaceful pine forests.',
    tamilSummary:
      'பழனி மலையில் அமைந்துள்ள கொடைக்கானல், நட்சத்திர ஏரி, கோக்கர்ஸ் வாக் மற்றும் பில்லர் ராக்ஸ் ஆகியவற்றால் பிரபலமானது.',
    experiences: [
      'Cycling around star-shaped Kodaikanal Lake',
      'Cloud watching from Coaker’s Walk',
      'Exploring Shola pine forests & homemade chocolates'
    ],
    attractions: [
      {
        id: 'kodai-lake',
        name: 'Kodaikanal Lake',
        tamilName: 'கொடைக்கானல் ஏரி',
        category: 'lakes',
        isFamous: true,
        hours: '6:00 AM – 5:30 PM',
        entryFee: 'Free Walk • Boating ₹200–₹450 (Sample)',
        duration: '1.5 – 2 hours',
        shortDesc: 'Iconic 60-acre star-shaped man-made lake ringed by a 5 km scenic walking and cycling path.',
        historySignificance:
          'Created in 1863 by Sir Vere Henry Levinge, the Collector of Madurai, who dammed three hill streams and introduced boating.',
        whyFamous:
          'Signature lakeside cycling, rowboating, and misty morning strolls at the heart of Kodaikanal.',
        tamilSummary:
          '1863-ல் உருவாக்கப்பட்ட 60 ஏக்கர் நட்சத்திர வடிவ ஏரி; சைக்கிள் மற்றும் படகு சவாரிக்கு சிறந்தது.',
        nearby: ['Bryant Park', 'Coaker’s Walk'],
        mapPos: { x: 165, y: 150 },
        localAccess: '500 m from Kodai Bus Stand (Walking distance or Auto ₹50)'
      },
      {
        id: 'coakers-walk',
        name: 'Coaker’s Walk',
        tamilName: 'கோக்கர்ஸ் வாக்',
        category: 'viewpoints',
        isFamous: true,
        hours: '7:00 AM – 7:00 PM',
        entryFee: '₹20 Entry • Camera ₹30 (Sample)',
        duration: '45 mins – 1 hour',
        shortDesc: '1-km paved cliffside promenade offering dramatic views of the Vaigai plains and rolling valley mist.',
        historySignificance:
          'Built in 1872 by Lt. Coaker, this narrow ridge walk reveals the rare Brocken Spectre phenomenon on misty mornings.',
        whyFamous:
          'Best sunrise and cloud-walk viewpoint just minutes from Kodaikanal Lake.',
        tamilSummary:
          'மலை விளிம்பில் அமைந்த 1 கி.மீ நடைபாதை; மேகக் கூட்டங்களையும் பள்ளத்தாக்கையும் ரசிக்கலாம்.',
        nearby: ['Kodaikanal Lake', 'Bryant Park'],
        mapPos: { x: 235, y: 175 },
        localAccess: '1 km from Kodaikanal Lake (10-min walk or Auto ₹60)'
      },
      {
        id: 'pillar-rocks',
        name: 'Pillar Rocks',
        tamilName: 'பில்லர் ராக்ஸ்',
        category: 'viewpoints',
        isFamous: true,
        hours: '9:00 AM – 4:00 PM',
        entryFee: '₹20 Entry (Sample)',
        duration: '1 hour',
        shortDesc: 'Three giant vertical granite boulders standing 122 meters tall amidst swirling mountain clouds.',
        historySignificance:
          'Geological granite monoliths surrounded by manicured mini gardens and dramatic valley drops.',
        whyFamous:
          'Towering 400-foot twin rock pillars framed by sudden shifts of sun and fog.',
        tamilSummary:
          '122 மீட்டர் உயரமுள்ள மூன்று பிரமாண்ட பாறைத் தூண்கள்.',
        nearby: ['Guna Caves', 'Pine Forest', 'Moir Point'],
        mapPos: { x: 95, y: 215 },
        localAccess: '7.5 km from Kodai Lake (Cab ₹450 or Sightseeing Bus)'
      },
      {
        id: 'bryant-park',
        name: 'Bryant Park',
        tamilName: 'பிரையன்ட் பூங்கா',
        category: 'gardens',
        isFamous: false,
        hours: '9:00 AM – 6:00 PM',
        entryFee: '₹30 Adult (Sample)',
        duration: '1 hour',
        shortDesc: '20.5-acre botanical garden on the eastern bank of Kodaikanal Lake with glasshouses and 325+ tree species.',
        historySignificance:
          'Planned in 1908 by forest officer H.D. Bryant, hosting Kodaikanal’s vibrant summer flower show.',
        whyFamous:
          'Peaceful lakeside floral terraces and hybrid rose beds.',
        tamilSummary:
          'கொடைக்கானல் ஏரி அருகே அமைந்த அழகிய மலர் மற்றும் தாவரவியல் பூங்கா.',
        nearby: ['Kodaikanal Lake', 'Coaker’s Walk'],
        mapPos: { x: 215, y: 145 },
        localAccess: 'Walking distance from Kodai Lake boathouse'
      }
    ]
  },
  {
    id: 'munnar',
    name: 'Munnar',
    tamilName: 'மூணாறு',
    region: 'Idukki, Kerala (Near TN Border)',
    tagline: 'Emerald Tea Highlands',
    tamilTagline: 'பசுமை தேயிலை மலைநாடு',
    elevation: '1,600 m',
    bestTime: 'September – May',
    climate: '15°C – 24°C • Tea Valleys & Shola Mist',
    heroImage: 'https://images.unsplash.com/photo-1777532996520-ed3d06cb2198?auto=format&fit=crop&w=1600&q=85',
    mapCoords: { x: 118, y: 274 },
    summary:
      'Where three mountain streams meet, Munnar blankets the Western Ghats in endless emerald tea plantations, rare Neelakurinji habitats, and misty reservoirs.',
    tamilSummary:
      'மூன்று ஆறுகள் சங்கமிக்கும் மூணாறு, பசுமையான தேயிலைத் தோட்டங்கள் மற்றும் வனவிலங்கு சரணாலயங்களுக்குப் புகழ்பெற்றது.',
    experiences: [
      'Spotting endangered Nilgiri Tahr at Eravikulam',
      'Sunrise above clouds at Top Station',
      'Tea tasting at Lockhart & Tata Tea Museum'
    ],
    attractions: [
      {
        id: 'eravikulam-park',
        name: 'Eravikulam National Park',
        tamilName: 'இரவிகுளம் தேசிய பூங்கா',
        category: 'nature',
        isFamous: true,
        hours: '7:30 AM – 4:00 PM',
        entryFee: '₹200 Indian Adult (Sample)',
        duration: '2.5 – 3 hours',
        shortDesc: 'High-altitude rolling grassland reserve protecting the endangered Nilgiri Tahr and Anamudi peak views.',
        historySignificance:
          'Once a colonial game reserve, declared a national park in 1978; home to the famous 12-year Neelakurinji bloom.',
        whyFamous:
          'Close encounters with wild Nilgiri Tahr along misty Rajamalai cliff trails.',
        tamilSummary:
          'அரிய வகை வரையாடுகளையும் நீலக்குறிஞ்சி மலர்களையும் பாதுகாக்கும் தேசிய பூங்கா.',
        nearby: ['Tea Museum', 'Mattupetty Dam'],
        mapPos: { x: 120, y: 95 },
        localAccess: '13 km from Munnar Town (Taxi ₹600 or KSRTC Bus ₹35)'
      },
      {
        id: 'munnar-tea-museum',
        name: 'Tata Tea Museum (Nallathanni)',
        tamilName: 'தேயிலை அருங்காட்சியகம்',
        category: 'heritage',
        isFamous: true,
        hours: '9:00 AM – 4:00 PM (Closed Mon)',
        entryFee: '₹150 Adult (Sample)',
        duration: '1 hour',
        shortDesc: 'Heritage tea museum chronicling Munnar’s 1880s plantation roots with antique machinery and tasting rooms.',
        historySignificance:
          'Preserves century-old tea rollers, sundials, and stories of High Range pioneers.',
        whyFamous:
          'Immersive showcase of Munnar’s tea heritage with freshly brewed cardamom and white tea.',
        tamilSummary:
          'மூணாறு தேயிலை வரலாற்றையும் பழமையான இயந்திரங்களையும் காட்சிப்படுத்தும் அருங்காட்சியகம்.',
        nearby: ['Eravikulam National Park', 'Blossom Park'],
        mapPos: { x: 185, y: 155 },
        localAccess: '2 km from Munnar Town (Auto ₹80)'
      },
      {
        id: 'mattupetty-dam',
        name: 'Mattupetty Dam & Lake',
        tamilName: 'மாட்டுப்பட்டி அணை',
        category: 'lakes',
        isFamous: true,
        hours: '9:30 AM – 5:00 PM',
        entryFee: '₹20 Entry • Speedboat ₹500 (Sample)',
        duration: '1.5 hours',
        shortDesc: 'Tranquil concrete gravity dam nestled between tea hills and Shola forests, popular for boating and elephant sightings.',
        historySignificance:
          'Constructed in the 1940s for hydroelectric power and water conservation in the Pallivasal project.',
        whyFamous:
          'Mirror-like mountain reservoir with speedboating and Echo Point nearby.',
        tamilSummary:
          'பசுமை மலைகளுக்கு நடுவே அமைந்துள்ள அமைதியான அணை மற்றும் படகு சவாரி தளம்.',
        nearby: ['Echo Point', 'Kundala Lake', 'Top Station'],
        mapPos: { x: 255, y: 170 },
        localAccess: '13 km from Munnar (Auto ₹400 or Local Bus ₹25)'
      },
      {
        id: 'top-station',
        name: 'Top Station Viewpoint',
        tamilName: 'டாப் ஸ்டேஷன் காட்சி முனை',
        category: 'viewpoints',
        isFamous: true,
        hours: '6:00 AM – 6:00 PM',
        entryFee: '₹30 Entry (Sample)',
        duration: '1.5 hours',
        shortDesc: 'Highest vantage point along the Munnar–Kodaikanal border offering sweeping cloud-sea views of Theni valley.',
        historySignificance:
          'Named after the historic upper terminus of the Kundala Valley ropeway that transported tea down to Bodinayakanur.',
        whyFamous:
          'Dramatic sunrise views literally above a carpet of clouds.',
        tamilSummary:
          'மேகங்களுக்கு மேலே இருந்து தேனி பள்ளத்தாக்கை காணும் உயர்ந்த காட்சி முனை.',
        nearby: ['Mattupetty Dam', 'Kundala Lake'],
        mapPos: { x: 310, y: 195 },
        localAccess: '32 km from Munnar Town (Cab ₹1,400 round trip)'
      }
    ]
  },
  {
    id: 'yercaud',
    name: 'Yercaud',
    tamilName: 'ஏற்காடு',
    region: 'Salem, Tamil Nadu',
    tagline: 'Jewel of the South',
    tamilTagline: 'தென்னகத்தின் ஆபரணம்',
    elevation: '1,515 m',
    bestTime: 'October – June',
    climate: '16°C – 26°C • Coffee & Pepper Estates',
    heroImage: 'https://images.unsplash.com/photo-1671818309562-046a8a4e8500?auto=format&fit=crop&w=1600&q=85',
    mapCoords: { x: 235, y: 145 },
    summary:
      'Perched in the Shevaroy Hills just 45 minutes up 20 hairpin bends from Salem, Yercaud offers tranquil coffee estates, Emerald Lake, and budget-friendly hill charm.',
    tamilSummary:
      'சேர்வராயன் மலையில் உள்ள ஏற்காடு, காபி தோட்டங்கள், மரகத ஏரி மற்றும் பகோடா பாயிண்ட் ஆகியவற்றால் அமைதியான சுற்றுலா தலமாகும்.',
    experiences: [
      '20-hairpin scenic drive through coffee plantations',
      'Peaceful rowboating on Emerald Lake',
      'Sunset over Salem plains from Pagoda Point'
    ],
    attractions: [
      {
        id: 'emerald-lake',
        name: 'Emerald Lake (Yercaud Lake)',
        tamilName: 'மரகத ஏரி',
        category: 'lakes',
        isFamous: true,
        hours: '8:30 AM – 5:30 PM',
        entryFee: 'Free • Boating ₹150–₹350 (Sample)',
        duration: '1.5 hours',
        shortDesc: 'Natural mountain lake bordered by floating fountain gardens and fragrant silver oak groves.',
        historySignificance:
          'The only natural lake among Tamil Nadu’s major hill stations, anchored at the center of Yercaud town.',
        whyFamous:
          'Serene lakeside walks and uncrowded pedal boating surrounded by coffee hills.',
        tamilSummary:
          'ஏற்காட்டின் மையத்தில் இயற்கையாக அமைந்த அமைதியான ஏரி.',
        nearby: ['Anna Park', 'Botanical Garden'],
        mapPos: { x: 165, y: 155 },
        localAccess: '500 m from Yercaud Bus Stand (Walkable)'
      },
      {
        id: 'pagoda-point',
        name: 'Pagoda Point',
        tamilName: 'பகோடா பாயிண்ட்',
        category: 'viewpoints',
        isFamous: true,
        hours: '6:00 AM – 7:00 PM',
        entryFee: 'Free Entry',
        duration: '45 mins',
        shortDesc: 'Eastern cliff viewpoint marked by stone pyramid shrines overlooking Kakambadi village and Salem valley.',
        historySignificance:
          'Named for four mysterious stone piles shaped like pagodas built by local hill tribes.',
        whyFamous:
          'Spectacular sunrise and shimmering night-light panorama of Salem city.',
        tamilSummary:
          'சேலம் பள்ளத்தாக்கின் அழகிய சூரிய உதயம் மற்றும் மலைக் காட்சியை காணும் இடம்.',
        nearby: ['Lady’s Seat', 'Emerald Lake'],
        mapPos: { x: 270, y: 135 },
        localAccess: '4.5 km from Emerald Lake (Auto ₹150)'
      },
      {
        id: 'yercaud-botanical-garden',
        name: 'National Orchidarium & Botanical Garden',
        tamilName: 'ஆர்க்கிட் & தாவரவியல் பூங்கா',
        category: 'gardens',
        isFamous: false,
        hours: '9:00 AM – 5:00 PM',
        entryFee: '₹30 Adult (Sample)',
        duration: '1 hour',
        shortDesc: 'Botanical Survey of India conservatory housing 250+ rare Western & Eastern Ghats orchids and pitcher plants.',
        historySignificance:
          'Established in 1963 to conserve endangered South Indian hill orchids and medicinal herbs.',
        whyFamous:
          'Home to insect-eating pitcher plants and the historic Kurinji collection.',
        tamilSummary:
          '250-க்கும் மேற்பட்ட அரிய ஆர்க்கிட் மலர்கள் கொண்ட தாவரவியல் பூங்கா.',
        nearby: ['Emerald Lake', 'Rose Garden'],
        mapPos: { x: 195, y: 105 },
        localAccess: '2.5 km from Yercaud Lake (Auto ₹100)'
      }
    ]
  },
  {
    id: 'kanyakumari',
    name: 'Kanyakumari',
    tamilName: 'கன்னியாகுமரி',
    region: 'Southernmost Tip of India, Tamil Nadu',
    tagline: 'Where Three Seas Meet',
    tamilTagline: 'முக்கடல் சங்கமம்',
    elevation: 'Sea Level',
    bestTime: 'October – March',
    climate: '24°C – 32°C • Ocean Breeze & Sunsets',
    heroImage: 'https://images.unsplash.com/photo-1605822726565-88069f152c9c?auto=format&fit=crop&w=1600&q=85',
    mapCoords: { x: 200, y: 345 },
    summary:
      'At India’s southernmost cape, the Bay of Bengal, Indian Ocean, and Arabian Sea converge around iconic ocean monuments dedicated to Swami Vivekananda and Tamil poet Thiruvalluvar.',
    tamilSummary:
      'இந்தியாவின் தென்கோடியில் முக்கடலும் சங்கமிக்கும் கன்னியாகுமரி, விவேகானந்தர் பாறை மற்றும் திருவள்ளுவர் சிலையால் உலகப் புகழ் பெற்றது.',
    experiences: [
      'Watching sunrise and sunset over the ocean',
      'Ferry ride to Vivekananda Rock & Thiruvalluvar Statue',
      'Exploring wooden architecture at Padmanabhapuram Palace'
    ],
    attractions: [
      {
        id: 'vivekananda-rock',
        name: 'Vivekananda Rock Memorial',
        tamilName: 'விவேகானந்தர் பாறை நினைவகம்',
        category: 'heritage',
        isFamous: true,
        hours: '8:00 AM – 4:00 PM',
        entryFee: '₹30 Entry + ₹75 Ferry (Sample)',
        duration: '1.5 hours',
        shortDesc: 'Sacred ocean islet monument 500 m offshore where Swami Vivekananda meditated in December 1892.',
        historySignificance:
          'Built in 1970 blending Chola, Pallava, and Belur architectural styles on the rock where Vivekananda attained enlightenment.',
        whyFamous:
          'Unmatched 360° ocean panorama from the meditation hall surrounded by crashing waves.',
        tamilSummary:
          '1892-ல் சுவாமி விவேகானந்தர் தியானம் செய்த கடல் பாறை நினைவகம்.',
        nearby: ['Thiruvalluvar Statue', 'Triveni Sangam'],
        mapPos: { x: 245, y: 215 },
        localAccess: 'Poompuhar Ferry from Kanyakumari Jetty every 30 mins'
      },
      {
        id: 'thiruvalluvar-statue',
        name: 'Thiruvalluvar Statue',
        tamilName: 'திருவள்ளுவர் சிலை',
        category: 'heritage',
        isFamous: true,
        hours: '8:00 AM – 4:00 PM',
        entryFee: 'Included in Ferry + Glass Bridge access',
        duration: '45 mins',
        shortDesc: '133-foot monumental stone sculpture celebrating Tamil sage-poet Thiruvalluvar, symbolizing the 133 chapters of Thirukkural.',
        historySignificance:
          'Unveiled on January 1, 2000; sculpted by V. Ganapati Sthapati using 3,681 carved stones.',
        whyFamous:
          'Iconic 133-ft coastal landmark linked to Vivekananda Rock by a scenic sea glass bridge.',
        tamilSummary:
          'திருக்குறளின் 133 அதிகாரங்களை குறிக்கும் 133 அடி உயர திருவள்ளுவர் சிலை.',
        nearby: ['Vivekananda Rock Memorial', 'Bhagavathy Amman Temple'],
        mapPos: { x: 275, y: 205 },
        localAccess: 'Connected by ferry & sea walkway from Vivekananda Rock'
      },
      {
        id: 'triveni-sangam',
        name: 'Triveni Sangam & Sunrise Point',
        tamilName: 'திரிவேணி சங்கமம்',
        category: 'viewpoints',
        isFamous: true,
        hours: 'Open 24 Hours (Best 5:45 AM & 6:00 PM)',
        entryFee: 'Free',
        duration: '1 hour',
        shortDesc: 'Confluence shore of the Arabian Sea, Indian Ocean, and Bay of Bengal renowned for multi-colored sands and moonrises.',
        historySignificance:
          'Revered coastal pilgrimage spot where you can witness both sunrise and sunset from the same shoreline.',
        whyFamous:
          'Only spot in mainland India to watch the Chitra Pournami full moon rise as the sun sets.',
        tamilSummary:
          'வங்காள விரிகுடா, அரபிக்கடல் மற்றும் இந்தியப் பெருங்கடல் சங்கமிக்கும் புனித கரை.',
        nearby: ['Gandhi Mandapam', 'Vivekananda Rock Memorial'],
        mapPos: { x: 165, y: 175 },
        localAccess: '300 m walk from Kanyakumari Bus Stand'
      },
      {
        id: 'padmanabhapuram-palace',
        name: 'Padmanabhapuram Palace',
        tamilName: 'பத்மநாபபுரம் அரண்மனை',
        category: 'heritage',
        isFamous: false,
        hours: '9:00 AM – 4:30 PM (Closed Mon)',
        entryFee: '₹50 Adult (Sample)',
        duration: '1.5 hours',
        shortDesc: '16th-century rosewood and teak palace showcasing intricate Kerala-Travancore craftsmanship and cooling black-gloss floors.',
        historySignificance:
          'Former capital seat of the Travancore kingdom built around 1601 CE; one of Asia’s finest wooden palaces.',
        whyFamous:
          'Marvel at secret underground passages, medicinal beds, and mirror-shine egg-white plaster floors.',
        tamilSummary:
          '16-ம் நூற்றாண்டைச் சேர்ந்த அற்புதமான மர வேலைப்பாடு கொண்ட வரலாற்று அரண்மனை.',
        nearby: ['Thirparappu Falls', 'Triveni Sangam'],
        mapPos: { x: 90, y: 95 },
        localAccess: '34 km from Kanyakumari (Bus ₹45 or Cab ₹1,200)'
      }
    ]
  },
  {
    id: 'coimbatore',
    name: 'Coimbatore',
    tamilName: 'கோயம்புத்தூர்',
    region: 'Western Tamil Nadu',
    tagline: 'Gateway to the Nilgiris',
    tamilTagline: 'கொங்கு மண்டலத்தின் தலைநகர்',
    elevation: '411 m',
    bestTime: 'September – March',
    climate: '22°C – 32°C • Foothills & Culture',
    heroImage: 'https://images.unsplash.com/photo-1663672559784-d6d458c7e85f?auto=format&fit=crop&w=1600&q=85',
    mapCoords: { x: 182, y: 198 },
    summary:
      'Known as the Manchester of South India and the ideal transit hub to Ooty and Munnar, Coimbatore blends Western Ghats hill temples, Adiyogi monument, and Kongu cuisine.',
    tamilSummary:
      'நீலகிரி மலையின் நுழைவாயிலான கோயம்புத்தூர், ஆதியோகி சிலை, மருதமலை கோவில் மற்றும் கொங்கு உணவிற்கு பெயர் பெற்றது.',
    experiences: [
      'Evening light & sound show at Adiyogi',
      'Hilltop darshan at Marudhamalai Temple',
      'Gateway road trip or train to Ooty'
    ],
    attractions: [
      {
        id: 'adiyogi-statue',
        name: 'Adiyogi Shiva Statue (Isha Yoga)',
        tamilName: 'ஆதியோகி சிவன் சிலை',
        category: 'heritage',
        isFamous: true,
        hours: '6:00 AM – 8:00 PM (Light Show 7:00 PM)',
        entryFee: 'Free Entry',
        duration: '2 hours',
        shortDesc: '112-foot steel bust of Adiyogi set against the dramatic Velliangiri Foothills.',
        historySignificance:
          'Inaugurated in 2017 and recognized by Guinness World Records as the largest bust sculpture.',
        whyFamous:
          'Spectacular evening Divya Darshanam projection show amidst misty Western Ghats hills.',
        tamilSummary:
          'வெள்ளிங்கிரி மலை அடிவாரத்தில் அமைந்துள்ள 112 அடி உயர ஆதியோகி சிலை.',
        nearby: ['Kovai Kondattam', 'Siruvani Waterfalls'],
        mapPos: { x: 95, y: 185 },
        localAccess: '30 km from Coimbatore Junction (Bus 14D ₹40 or Cab ₹850)'
      },
      {
        id: 'marudhamalai-temple',
        name: 'Marudhamalai Murugan Temple',
        tamilName: 'மருதமலை முருகன் கோவில்',
        category: 'heritage',
        isFamous: true,
        hours: '6:00 AM – 8:30 PM',
        entryFee: 'Free Entry • Hill Bus ₹20 (Sample)',
        duration: '1.5 hours',
        shortDesc: 'Ancient 12th-century hilltop temple dedicated to Lord Murugan overlooking Coimbatore city.',
        historySignificance:
          'Celebrated as the Seventh House of Lord Murugan, nestled amid medicinal Marudham forests.',
        whyFamous:
          'Scenic hilltop shrine, serene forest breeze, and panoramic city sunrise.',
        tamilSummary:
          '12-ம் நூற்றாண்டு மலைக்கோவில்; இயற்கை சூழலுடன் கூடிய முருகன் தலம்.',
        nearby: ['Bharathiar University', 'Adiyogi Shiva Statue'],
        mapPos: { x: 145, y: 120 },
        localAccess: '15 km from Gandhipuram (Town Bus 70 ₹25 or Auto ₹300)'
      },
      {
        id: 'gedee-car-museum',
        name: 'Gedee Car Museum',
        tamilName: 'ஜிடி கார் அருங்காட்சியகம்',
        category: 'heritage',
        isFamous: false,
        hours: '9:00 AM – 6:30 PM (Closed Mon)',
        entryFee: '₹75 Adult (Sample)',
        duration: '1 – 1.5 hours',
        shortDesc: 'Curated collection of 100+ rare vintage European, American, and Indian automobiles from the late 1800s onwards.',
        historySignificance:
          'Founded by the G.D. Naidu Charities honoring Coimbatore’s industrial & engineering pioneer G.D. Naidu.',
        whyFamous:
          'Spot rare Benz Patent Motorwagen replicas, Rolls-Royces, and microcars in pristine condition.',
        tamilSummary:
          '100-க்கும் மேற்பட்ட பழமையான மற்றும் அரிய கார்கள் கொண்ட அருங்காட்சியகம்.',
        nearby: ['VOC Park & Zoo', 'Race Course Road'],
        mapPos: { x: 245, y: 165 },
        localAccess: 'Avinashi Road, 4 km from Coimbatore Junction (Auto ₹100)'
      }
    ]
  }
];

export const TRANSPORT_ROUTES = {
  'coimbatore->ooty': [
    {
      mode: 'Bus',
      operator: 'TNSTC Hill Express (Demo)',
      departure: '8:00 AM',
      arrival: '12:00 PM',
      duration: '4 hours',
      fare: '₹250',
      fareNum: 250,
      availability: '18 seats available (Simulated)',
      recommended: true,
      note: 'Scenic climb via Mettupalayam & Coonoor'
    },
    {
      mode: 'Train',
      operator: 'Nilgiri Mountain Railway (via Mettupalayam)',
      departure: '7:10 AM (MTP)',
      arrival: '11:55 AM (UAM)',
      duration: '4h 45m',
      fare: '₹320',
      fareNum: 320,
      availability: '6 Second Class seats (Simulated)',
      recommended: false,
      note: 'UNESCO Heritage Toy Train experience'
    },
    {
      mode: 'Taxi',
      operator: 'HillCab Private Sedan (Demo)',
      departure: 'Flexible (On-demand)',
      arrival: '3h from pickup',
      duration: '3 hours',
      fare: '₹2,500',
      fareNum: 2500,
      availability: 'Available anytime (Simulated)',
      recommended: false,
      note: 'Door-to-door pickup with photo stops'
    },
    {
      mode: 'Local',
      operator: 'Coimbatore–Mettupalayam Train + Shared Cab',
      departure: 'Every 45 mins',
      arrival: '~3h 30m total',
      duration: '3h 30m',
      fare: '₹420',
      fareNum: 420,
      availability: 'Frequent departures (Simulated)',
      recommended: false,
      note: 'Budget combo route via Kotagiri'
    }
  ],
  'chennai->ooty': [
    {
      mode: 'Train',
      operator: 'Nilgiri Express + Toy Train (Demo)',
      departure: '9:05 PM',
      arrival: '11:55 AM (+1)',
      duration: '14h 50m',
      fare: '₹780',
      fareNum: 780,
      availability: '12 Sleeper / 4 3AC (Simulated)',
      recommended: true,
      note: 'Overnight train to Mettupalayam, connect to Toy Train'
    },
    {
      mode: 'Bus',
      operator: 'SETC Semi-Sleeper AC (Demo)',
      departure: '8:30 PM',
      arrival: '7:30 AM (+1)',
      duration: '11 hours',
      fare: '₹950',
      fareNum: 950,
      availability: '9 seats available (Simulated)',
      recommended: false,
      note: 'Direct overnight highway coach to Ooty Bus Stand'
    },
    {
      mode: 'Taxi',
      operator: 'Outstation SUV (Demo)',
      departure: 'Flexible',
      arrival: '~9h 30m',
      duration: '9h 30m',
      fare: '₹8,200',
      fareNum: 8200,
      availability: 'Available (Simulated)',
      recommended: false,
      note: 'Private highway transfer via Salem'
    }
  ],
  'madurai->kodaikanal': [
    {
      mode: 'Bus',
      operator: 'TNSTC Kodai Direct (Demo)',
      departure: '7:30 AM',
      arrival: '11:00 AM',
      duration: '3h 30m',
      fare: '₹210',
      fareNum: 210,
      availability: '22 seats available (Simulated)',
      recommended: true,
      note: 'Direct bus via Batlagundu'
    },
    {
      mode: 'Taxi',
      operator: 'Palani Hills Cab (Demo)',
      departure: 'Flexible',
      arrival: '2h 45m',
      duration: '2h 45m',
      fare: '₹2,600',
      fareNum: 2600,
      availability: 'Available (Simulated)',
      recommended: false,
      note: 'Includes Silver Cascade waterfall stop'
    },
    {
      mode: 'Train',
      operator: 'Train to Kodai Road + Local Bus (Demo)',
      departure: '6:45 AM',
      arrival: '10:30 AM',
      duration: '3h 45m',
      fare: '₹290',
      fareNum: 290,
      availability: 'Open seating (Simulated)',
      recommended: false,
      note: '45 min rail + 2.5 hr hill climb from Kodai Road station'
    }
  ],
  'salem->yercaud': [
    {
      mode: 'Bus',
      operator: 'TNSTC Town Bus 24 (Demo)',
      departure: 'Every 30 mins (6:00 AM – 8:00 PM)',
      arrival: '+1 hour',
      duration: '1 hour',
      fare: '₹45',
      fareNum: 45,
      availability: 'Frequent (Simulated)',
      recommended: true,
      note: 'Climbs 20 scenic hairpin bends from Hasthampatti'
    },
    {
      mode: 'Taxi',
      operator: 'Shevaroy Cab (Demo)',
      departure: 'Flexible',
      arrival: '45 mins',
      duration: '45 mins',
      fare: '₹900',
      fareNum: 900,
      availability: 'Available (Simulated)',
      recommended: false,
      note: 'Pickup from Salem Railway Junction'
    }
  ]
};

export function getSimulatedRoutes(origin, destinationObj, attractionObj = null) {
  const cleanOrigin = (origin || 'Coimbatore').trim();
  const key = `${cleanOrigin.toLowerCase()}->${destinationObj.id}`;
  const targetLabel = attractionObj ? `${attractionObj.name}, ${destinationObj.name}` : destinationObj.name;

  if (TRANSPORT_ROUTES[key]) {
    return {
      routeTitle: `${cleanOrigin} → ${targetLabel}`,
      options: TRANSPORT_ROUTES[key],
      localTip: attractionObj ? attractionObj.localAccess : null
    };
  }

  // Realistic simulated route synthesis for any other South Indian city -> destination
  const isLocal = cleanOrigin.toLowerCase().includes(destinationObj.id) || cleanOrigin.toLowerCase() === 'town center';
  if (isLocal && attractionObj) {
    return {
      routeTitle: `${destinationObj.name} Center → ${attractionObj.name}`,
      options: [
        {
          mode: 'Local',
          operator: 'Town Shuttle / Auto Rickshaw (Demo)',
          departure: 'Every 15 mins',
          arrival: '15–25 mins',
          duration: '20 mins',
          fare: '₹80 – ₹150',
          fareNum: 100,
          availability: 'Readily available (Simulated)',
          recommended: true,
          note: attractionObj.localAccess
        },
        {
          mode: 'Taxi',
          operator: 'Local Sightseeing Cab (Demo)',
          departure: 'On-demand',
          arrival: '15 mins',
          duration: '15 mins',
          fare: '₹350',
          fareNum: 350,
          availability: 'Available (Simulated)',
          recommended: false,
          note: 'Point-to-point or half-day sightseeing package'
        },
        {
          mode: 'Bus',
          operator: 'Municipal Town Bus (Demo)',
          departure: 'Every 30 mins',
          arrival: '30 mins',
          duration: '30 mins',
          fare: '₹20',
          fareNum: 20,
          availability: 'Open boarding (Simulated)',
          recommended: false,
          note: 'Most economical local transit'
        }
      ],
      localTip: attractionObj.localAccess
    };
  }

  const baseDistHrs = destinationObj.id === 'kanyakumari' ? 6.5 : 4;
  return {
    routeTitle: `${cleanOrigin} → ${targetLabel}`,
    options: [
      {
        mode: 'Bus',
        operator: 'TNSTC / State Express Coach (Demo)',
        departure: '7:30 AM',
        arrival: `${Math.round(7.5 + baseDistHrs)}:30 ${baseDistHrs > 4.5 ? 'PM' : 'AM'}`,
        duration: `${baseDistHrs} hours`,
        fare: `₹${Math.round(baseDistHrs * 75)}`,
        fareNum: Math.round(baseDistHrs * 75),
        availability: '14 seats available (Simulated)',
        recommended: true,
        note: `Direct or 1-hop express service to ${destinationObj.name}`
      },
      {
        mode: 'Train',
        operator: 'Southern Railway Express + Feeder (Demo)',
        departure: '6:15 AM',
        arrival: `${Math.round(6 + baseDistHrs)}:45 PM`,
        duration: `${baseDistHrs + 0.5} hours`,
        fare: `₹${Math.round(baseDistHrs * 90)}`,
        fareNum: Math.round(baseDistHrs * 90),
        availability: '8 seats available (Simulated)',
        recommended: false,
        note: `Nearest railhead transfer into ${destinationObj.name}`
      },
      {
        mode: 'Taxi',
        operator: 'SouthIndia Intercity Cab (Demo)',
        departure: 'Flexible',
        arrival: `${Math.max(2, baseDistHrs - 1)} hours`,
        duration: `${Math.max(2, baseDistHrs - 1)} hours`,
        fare: `₹${Math.round(baseDistHrs * 650)}`,
        fareNum: Math.round(baseDistHrs * 650),
        availability: 'Instant dispatch (Simulated)',
        recommended: false,
        note: attractionObj
          ? `Direct drop right at ${attractionObj.name}`
          : `Private AC sedan to ${destinationObj.name}`
      }
    ],
    localTip: attractionObj ? attractionObj.localAccess : null
  };
}

export const ACCOMMODATIONS = [
  // OOTY
  {
    id: 'stay-ooty-1',
    destinationId: 'ooty',
    name: 'Eucalyptus Mist Homestay',
    type: 'Homestay',
    location: 'Lake Road, Ooty',
    nearAttraction: 'Ooty Lake',
    distanceKm: 0.4,
    pricePerNight: 1650,
    rating: 4.7,
    facilities: ['Free Breakfast', 'Heater', 'Lake View', 'Free Wi-Fi'],
    highlight: 'Cozy family-run cottage 5 mins walk from Ooty Lake boathouse.'
  },
  {
    id: 'stay-ooty-2',
    destinationId: 'ooty',
    name: 'Nilgiri Heritage Cottage',
    type: 'Homestay',
    location: 'Fern Hill, Ooty',
    nearAttraction: 'Ooty Lake',
    distanceKm: 0.9,
    pricePerNight: 1900,
    rating: 4.6,
    facilities: ['Bonfire', 'Home-cooked Dinner', 'Parking', 'Garden'],
    highlight: 'Warm timber interiors nestled amidst quiet pine trees near Ooty Lake.'
  },
  {
    id: 'stay-ooty-3',
    destinationId: 'ooty',
    name: 'Garden Crest Boutique Hotel',
    type: 'Hotel',
    location: 'Charing Cross, Ooty',
    nearAttraction: 'Government Botanical Garden',
    distanceKm: 0.7,
    pricePerNight: 3200,
    rating: 4.5,
    facilities: ['Restaurant', 'Room Heater', '24h Hot Water', 'Tour Desk'],
    highlight: 'Central location minutes from Botanical Garden and Tibetan Market.'
  },
  {
    id: 'stay-ooty-4',
    destinationId: 'ooty',
    name: 'Tea Valley Cloud Resort',
    type: 'Resort',
    location: 'Doddabetta Road, Ooty',
    nearAttraction: 'Doddabetta Peak',
    distanceKm: 2.1,
    pricePerNight: 5400,
    rating: 4.9,
    facilities: ['Valley Balcony', 'Tea Estate Walk', 'Spa', 'Breakfast Included'],
    highlight: 'Panoramic sunrise views over Nilgiri tea terraces.'
  },
  {
    id: 'stay-ooty-5',
    destinationId: 'ooty',
    name: 'Backpackers Nilgiri Dorms',
    type: 'Budget',
    location: 'Commercial Road, Ooty',
    nearAttraction: 'Nilgiri Mountain Railway',
    distanceKm: 0.5,
    pricePerNight: 950,
    rating: 4.3,
    facilities: ['Wi-Fi', 'Lockers', 'Cafe', 'Station Pickup'],
    highlight: 'Clean, affordable stay right near Ooty Toy Train Station.'
  },

  // KODAIKANAL
  {
    id: 'stay-kodai-1',
    destinationId: 'kodaikanal',
    name: 'Starlight Lake Homestay',
    type: 'Homestay',
    location: 'Upper Lake Road, Kodaikanal',
    nearAttraction: 'Kodaikanal Lake',
    distanceKm: 0.3,
    pricePerNight: 1800,
    rating: 4.8,
    facilities: ['Lakefront Deck', 'Fireplace', 'Homemade Breakfast', 'Wi-Fi'],
    highlight: 'Steps away from Kodaikanal Lake cycling track.'
  },
  {
    id: 'stay-kodai-2',
    destinationId: 'kodaikanal',
    name: 'Pine Whisper Resort',
    type: 'Resort',
    location: 'Observatory Road, Kodaikanal',
    nearAttraction: 'Coaker’s Walk',
    distanceKm: 1.4,
    pricePerNight: 4600,
    rating: 4.7,
    facilities: ['Bonfire Lawn', 'Valley View', 'Multi-cuisine Dining', 'Parking'],
    highlight: 'Secluded pine-grove cottages with misty valley balconies.'
  },
  {
    id: 'stay-kodai-3',
    destinationId: 'kodaikanal',
    name: 'Kodai Valley Inn',
    type: 'Budget',
    location: 'Seven Roads Junction',
    nearAttraction: 'Bryant Park',
    distanceKm: 0.6,
    pricePerNight: 1200,
    rating: 4.2,
    facilities: ['Hot Water', 'Wi-Fi', 'Travel Desk'],
    highlight: 'Pocket-friendly rooms close to Bryant Park and market.'
  },

  // MUNNAR
  {
    id: 'stay-munnar-1',
    destinationId: 'munnar',
    name: 'Cardamom Breeze Homestay',
    type: 'Homestay',
    location: 'Chithirapuram, Munnar',
    nearAttraction: 'Tata Tea Museum (Nallathanni)',
    distanceKm: 3.5,
    pricePerNight: 1750,
    rating: 4.7,
    facilities: ['Spice Garden Walk', 'Kerala Breakfast', 'Wi-Fi', 'Parking'],
    highlight: 'Authentic Kerala hospitality surrounded by cardamom & tea hills.'
  },
  {
    id: 'stay-munnar-2',
    destinationId: 'munnar',
    name: 'Shola Horizon Resort',
    type: 'Resort',
    location: 'Pallivasal, Munnar',
    nearAttraction: 'Eravikulam National Park',
    distanceKm: 6.2,
    pricePerNight: 5100,
    rating: 4.8,
    facilities: ['Infinity Valley View', 'Ayurveda Spa', 'Restaurant', 'Campfire'],
    highlight: 'Private hill cottages overlooking misty tea valleys.'
  },
  {
    id: 'stay-munnar-3',
    destinationId: 'munnar',
    name: 'High Range Traveler Stay',
    type: 'Budget',
    location: 'Old Munnar',
    nearAttraction: 'Tata Tea Museum (Nallathanni)',
    distanceKm: 1.2,
    pricePerNight: 1100,
    rating: 4.3,
    facilities: ['Wi-Fi', 'Hot Water', 'Jeep Safari Desk'],
    highlight: 'Convenient base near Munnar KSRTC bus stand.'
  },

  // YERCAUD
  {
    id: 'stay-yercaud-1',
    destinationId: 'yercaud',
    name: 'Coffee Blossom Homestay',
    type: 'Homestay',
    location: 'Lake Loop Road, Yercaud',
    nearAttraction: 'Emerald Lake (Yercaud Lake)',
    distanceKm: 0.5,
    pricePerNight: 1500,
    rating: 4.6,
    facilities: ['Filter Coffee', 'Estate Tour', 'Wi-Fi', 'Parking'],
    highlight: 'Peaceful estate cottage walking distance from Emerald Lake.'
  },
  {
    id: 'stay-yercaud-2',
    destinationId: 'yercaud',
    name: 'Shevaroy Crest Hotel',
    type: 'Hotel',
    location: 'Pagoda Point Road, Yercaud',
    nearAttraction: 'Pagoda Point',
    distanceKm: 1.1,
    pricePerNight: 2900,
    rating: 4.5,
    facilities: ['Pool', 'Restaurant', 'Kids Play Area', 'View Deck'],
    highlight: 'Great family hotel near Pagoda Point sunrise trail.'
  },

  // KANYAKUMARI
  {
    id: 'stay-kanyakumari-1',
    destinationId: 'kanyakumari',
    name: 'Sangam Sunrise Hotel',
    type: 'Hotel',
    location: 'Beach Road, Kanyakumari',
    nearAttraction: 'Triveni Sangam & Sunrise Point',
    distanceKm: 0.2,
    pricePerNight: 2400,
    rating: 4.6,
    facilities: ['Sea View Terrace', 'AC Rooms', 'Vegetarian Restaurant', 'Wi-Fi'],
    highlight: 'Watch the ocean sunrise directly from the rooftop terrace.'
  },
  {
    id: 'stay-kanyakumari-2',
    destinationId: 'kanyakumari',
    name: 'Cape Breeze Homestay',
    type: 'Homestay',
    location: 'Sannathi Street, Kanyakumari',
    nearAttraction: 'Vivekananda Rock Memorial',
    distanceKm: 0.4,
    pricePerNight: 1450,
    rating: 4.5,
    facilities: ['Ferry Jetty Walk', 'AC / Non-AC', 'Home Meals', 'Wi-Fi'],
    highlight: 'Friendly coastal homestay 4 minutes from Poompuhar Ferry Jetty.'
  },

  // COIMBATORE
  {
    id: 'stay-coimbatore-1',
    destinationId: 'coimbatore',
    name: 'Kongu Residency',
    type: 'Hotel',
    location: 'Race Course Road, Coimbatore',
    nearAttraction: 'Gedee Car Museum',
    distanceKm: 1.5,
    pricePerNight: 2600,
    rating: 4.6,
    facilities: ['Breakfast', 'AC', 'EV Charging', 'Airport Shuttle'],
    highlight: 'Tree-lined upscale neighborhood ideal before heading to Ooty.'
  },
  {
    id: 'stay-coimbatore-2',
    destinationId: 'coimbatore',
    name: 'Velliangiri Foothill Homestay',
    type: 'Homestay',
    location: 'Pooluvapatti, Coimbatore',
    nearAttraction: 'Adiyogi Shiva Statue (Isha Yoga)',
    distanceKm: 4.0,
    pricePerNight: 1600,
    rating: 4.7,
    facilities: ['Farm View', 'South Indian Meals', 'Parking', 'Wi-Fi'],
    highlight: 'Quiet palm-grove homestay near Velliangiri hills and Adiyogi.'
  }
];

export function buildSampleItinerary(destination, days = 2) {
  const numDays = Math.max(1, Math.min(3, days));
  const atts = destination.attractions;
  const plan = [];

  if (destination.id === 'ooty' && numDays === 2) {
    return {
      destinationId: destination.id,
      destinationName: destination.name,
      daysCount: 2,
      estimatedBudget: '₹5,800 – ₹7,500 per person (Stay + Local Transit + Food & Entry)',
      days: [
        {
          day: 1,
          title: 'Gardens, Lakes & Heritage Charm',
          items: [
            { id: 'ooty-botanical-garden', time: '9:00 AM', duration: '2 hrs', travelNote: '15 min auto from town', transport: 'Auto / Walk', title: 'Government Botanical Garden' },
            { id: 'ooty-lake', time: '12:00 PM', duration: '1.5 hrs', travelNote: '10 min drive + lakeside lunch', transport: 'Auto (₹90)', title: 'Ooty Lake Boating & Lunch' },
            { id: 'ooty-rose-garden', time: '3:30 PM', duration: '1 hr', travelNote: '12 min ride up Elk Hill', transport: 'Auto (₹100)', title: 'Government Rose Garden' }
          ]
        },
        {
          day: 2,
          title: 'Highest Peaks, Tea & Local Markets',
          items: [
            { id: 'doddabetta-peak', time: '8:30 AM', duration: '1.5 hrs', travelNote: '25 min hill drive', transport: 'Shared Cab / Cab', title: 'Doddabetta Peak & Telescope House' },
            { id: 'ooty-tea-factory', time: '11:00 AM', duration: '1 hr', travelNote: '10 min downhill', transport: 'Cab / Auto', title: 'Tea Factory & Museum Tasting' },
            { id: 'local-shopping-ooty', time: '2:30 PM', duration: '2 hrs', travelNote: 'Charing Cross & Tibetan Market', transport: 'Walk', title: 'Homemade Chocolate & Nilgiri Oil Shopping' }
          ]
        }
      ]
    };
  }

  const perDay = Math.max(2, Math.ceil(atts.length / numDays));
  const timeSlots = ['9:00 AM', '12:00 PM', '3:30 PM', '5:30 PM'];
  for (let d = 0; d < numDays; d++) {
    const slice = atts.slice(d * perDay, (d + 1) * perDay);
    const items = (slice.length ? slice : [atts[d % atts.length]]).map((att, idx) => ({
      id: att.id,
      time: timeSlots[idx % timeSlots.length],
      duration: att.duration,
      travelNote: att.localAccess,
      transport: idx === 0 ? 'Cab / Auto' : 'Local Auto / Walk',
      title: att.name
    }));

    if (d === numDays - 1) {
      items.push({
        id: `shopping-${destination.id}`,
        time: '4:30 PM',
        duration: '1.5 hrs',
        travelNote: `${destination.name} Main Bazaar`,
        transport: 'Walk',
        title: `Local Handicrafts & ${destination.name} Specialties`
      });
    }

    plan.push({
      day: d + 1,
      title: d === 0 ? `Iconic Highlights of ${destination.name}` : `Scenic Views & Local Culture`,
      items
    });
  }

  return {
    destinationId: destination.id,
    destinationName: destination.name,
    daysCount: numDays,
    estimatedBudget: `₹${numDays * 2900} – ₹${numDays * 3800} per person (Simulated Estimate)`,
    days: plan
  };
}
