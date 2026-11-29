# VoiceTrip – Your AI Travel Companion

**VoiceTrip** is a voice-first, AI-powered tourism prototype designed to help travelers explore popular destinations across **Tamil Nadu and nearby South India** through natural voice and text conversations.

> **Important Disclaimer (Demonstration Data):**  
> All transportation schedules, fares, seat availability, attraction entry fees, opening hours, and hotel/homestay prices and ratings in this project are **simulated demonstration data** for prototype and hackathon presentation purposes. This app does not connect to live IRCTC, TNSTC, hotel, or payment APIs.

---

## Key Features

1. **Voice-First AI Travel Companion (English & Tamil)**
   - Uses the browser **Web Speech API** (`SpeechRecognition` / `webkitSpeechRecognition`) for voice input and **SpeechSynthesis API** for spoken audio responses.
   - Supports both **English (`en-IN`)** and **Tamil (`ta-IN`)** plus typed text input and one-tap quick voice prompts.
   - Maintains **multi-turn conversational context** (remembers the active destination, selected attraction, and filtered stay results).

2. **Homepage & South India Destination Discovery**
   - Destination search, interactive South India SVG map, popular destination cards (**Ooty, Kodaikanal, Munnar, Yercaud, Kanyakumari, Coimbatore**), featured attractions, and recommended voice travel flows.

3. **Detailed Attraction Explorer**
   - Curated attractions with cultural/historical significance, why each place is famous, sample opening hours, entry fees, recommended durations, nearby attractions, and an interactive destination attraction map.

4. **Transportation Recommendations (Demo Data)**
   - Simulated **Bus, Train, Taxi, and Local transit** options with departure/arrival times, durations, approximate fares, simulated availability, and recommended badges.

5. **Hotels, Homestays & Resorts Explorer**
   - Filter by destination, property type, max budget, and proximity to attractions—plus side-by-side property comparison.

6. **Personalized Travel Planner**
   - Generates 1-day, 2-day, or 3-day itineraries with timings, local transport tips, and estimated sample budgets—editable via UI or voice commands (e.g., *"Add Tea Factory to day 1"*, *"Remove Rose Garden"*).

---

## Technology Stack

- **Frontend:** Vanilla ES Modules (`HTML5`, `CSS3`, `JavaScript`) — zero build step required
- **Voice Input:** Browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`)
- **Voice Output:** Browser `SpeechSynthesis` API
- **Data:** Modular local JavaScript dataset (`src/data/travelData.js`)
- **Local Dev Server:** Built-in zero-dependency Windows PowerShell HTTP server (`server.ps1`), or any static server (`npx serve`, `python -m http.server`)

---

## Project Structure

```text
├── index.html                  # App shell, navigation & persistent Voice AI dock
├── styles.css                  # Responsive layout, voice orb animations & cards
├── server.ps1                  # Zero-dependency local HTTP server (Windows)
├── start.bat                   # One-click Windows launcher
├── .env.example                # Optional environment configuration reference
├── assets/images/              # Local destination images
└── src/
    ├── app.js                  # State management, voice-to-UI sync & event handlers
    ├── ai/
    │   ├── intentEngine.js     # Context-aware NLU & dialogue engine (EN + TA)
    │   └── speechService.js    # Web Speech API STT & TTS wrapper
    ├── data/
    │   └── travelData.js       # Simulated destinations, attractions, routes & stays
    └── ui/
        └── components.js       # View renderers & interactive SVG maps
```

---

## Running Locally

### Option 1: Windows (No Node.js or Python required)
Double-click `start.bat` or run in PowerShell:
```powershell
powershell -ExecutionPolicy Bypass -File .\server.ps1 -Port 8080
```
Then open **http://localhost:8080** in Google Chrome or Microsoft Edge (recommended for Web Speech API support).

### Option 2: Using Node.js or Python
```bash
npx serve .
# or
python -m http.server 8080
```

---

## Sample Voice Conversation Flows to Demo

1. *"Show me tourist places in Ooty"* → Opens Ooty and asks what category you want.
2. *"Show me famous places"* → Filters Ooty's famous attractions.
3. *"What is special about Doddabetta Peak?"* → Explains history, timings, and highlights.
4. *"How do I reach the lake?"* → Contextually resolves "the lake" to **Ooty Lake** and shows simulated transport options.
5. *"I need a homestay near Ooty Lake under ₹2,000"* → Filters Ooty Lake homestays under ₹2,000.
6. *"Show me the cheapest one"* → Sorts and highlights the lowest-priced option.
7. *"Plan a two-day trip to Ooty"* → Generates a 2-day itinerary with budget and timings.


## Run with Docker (recommended for evaluation)

VoiceTrip is a static website, so it does not need a Node.js build step or a backend server. Docker serves the existing project files with Nginx.

### Prerequisites
- Docker Desktop (Windows/macOS) or Docker Engine with the Docker Compose plugin (Linux).

### Start the application
From the repository's root directory (the folder containing `docker-compose.yml`), run:

```bash
docker compose up --build
```

Then open **http://localhost:8080** in your browser.

To stop the application, press `Ctrl+C` in the terminal. If it was started in detached mode, run:

```bash
docker compose down
```

### Notes
- The container serves the same static HTML, CSS, JavaScript, and image assets as the repository; it does not change application functionality.
- Voice input/output uses the browser's Web Speech APIs. Microphone permission and speech recognition support depend on the browser and operating system. Use a supported browser such as current Google Chrome or Microsoft Edge and allow microphone access.
- Transport schedules, fares, attraction details, and accommodation information remain simulated demonstration data, as described above. 
