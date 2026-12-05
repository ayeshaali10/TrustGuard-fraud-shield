# TrustGuard — Panic-Proof Scam Hook Shield
> **PromptWars Fraud Shield Hackathon Submission**  
> *Target Problem: Stage 2 ("The Hook") — Protecting Elderly Parents & Students from Digital Arrest and AI Voice-Clone Scams BEFORE Money or Data is Lost.*

---

## 🛡️ The Problem: Stage 2 ("The Hook")

Traditional fraud systems only trigger at **Stage 3 ("The Transaction")**, checking fraud scores at the bank level or blocking known phone numbers at **Stage 1 ("The Call")**.

However, the deadliest vulnerability lies in **Stage 2: "The Hook"**:
1. **Digital Arrest Scams**: Impersonators posing as CBI, Delhi Police, or FedEx claim narcotics or fake passports were found in a parcel under the victim's Aadhaar card. They threaten immediate arrest and force the victim onto a 24-hour video call ("Digital Arrest" — a complete legal fiction).
2. **AI Voice Clone Emergencies**: Fraudsters generate a 3-second clone of a child or grandchild sobbing uncontrollably after a fatal car accident, claiming they need immediate bail or hospital surgery fees.

Under extreme fear and manufactured urgency, non-tech-savvy victims experience **cognitive tunnel vision**. They obey instructions blindly, keep the call secret from relatives, and rush to empty their retirement savings.

**TrustGuard breaks the psychological hook within 3 seconds.**

---

## ✨ Core Features & Technical Highlights

### 1. Live Hook Detector (Voice & Script)
- **Real-Time Web Speech Listener**: Uses the browser's native `SpeechRecognition` / `webkitSpeechRecognition` to transcribe incoming call audio live.
- **Dynamic Web Audio Waveform**: Built-in canvas visualizer processing real frequency bin data and time-domain waveforms (`AudioContext` + `AnalyserNode`).
- **Instant 1-Click Realistic Scenarios**:
  - `1. Fake Police Digital Arrest`: CBI extortion, 140g MDMA drug parcel, Supreme Court warrant, Skype confinement, RBI audit account.
  - `2. Cloned Voice Relative Emergency`: Crying child in hospital/lockup, accident bail, secrecy command, urgent UPI transfer.
  - `3. Safe Verified Bank Call`: Legitimate HDFC customer advisory explicitly reiterating safety protocols.
  - `4. Electricity Power Cut Alert`: Fake utility disconnection threat.
- **Dual-Engine AI Brain**:
  - Server-side **Gemini 2.5 Flash** (`@google/genai`) returning strict JSON with `risk_score`, `scam_type`, `red_flags`, `plain_english_advice`, and `decoy_reply`.
  - **100% Reliable Local English Heuristic Fallback**: Evaluates legal fallacies, urgency cues, and extracts UPI IDs/phone numbers even without internet or API keys.

### 2. Panic-Proof Verdict & Active Hook Breakers (Risk ≥ 65%)
- **Psychological Trick Callout**: Bold, 24px+ plain-English banner dismantling the deception (e.g., *"No police or CBI officer in India can place anyone under 'Digital Arrest' over a call"*).
- **Interactive Family Safe-Word Challenge**: Prompts the senior to ask the caller for the secret family word (e.g., `BlueMango`). If they fail or get hostile, risk is instantly raised to 100% and payments are locked.
- **1-Tap Call Real Number**: Prompts the elder to hang up and dials their verified child's number directly (`+91 98765 43210`).
- **AI Decoy Staller Bot**: Generates polite, confused elderly replies (*"My hearing aid battery is weak... what was your badge number?"*) with optional browser **Text-to-Speech (TTS)** read-aloud to stall the scammer while logging evidence.

### 3. Last-Mile UPI Cooling-Off Lock & Family Guardian Co-Pilot
- **Simulated UPI Transfer Tester**: Emulates Indian UPI payment flows (PhonePe/GPay).
- **Automatic Payment Freeze**: Whenever call risk is high (≥65%) or Guardian Lock is active, payments are instantly frozen.
- **60-Second Cooling-Off Timer**: Enforces a breathing cooldown to interrupt the adrenaline rush.
- **Guardian 2FA PIN Unlock**: Requires guardian PIN (Demo PIN: `4829`) to unlock, preventing victims from surrendering funds under coercion.
- **Family Guardian Mode**: Caregiver dashboard with parent's live risk status, 1-tap **"Remote Freeze Parent UPI"** toggle, and blocked transfer logs.

### 4. One-Click 1930 Cybercrime Dossier Export
- India's National Cyber Crime Reporting Portal helpline is **1930** (`cybercrime.gov.in`).
- One-click exporter generates an official incident dossier containing:
  - Incident ID & timestamp
  - Extracted scammer UPI addresses and phone numbers
  - Impersonated institutions (CBI, Customs, Courts)
  - Full audio transcript and algorithmic red flags
  - Legal citations clarifying the statutory impossibility of "Digital Arrest"
- Available for download as `.txt`, `.json`, or 1-tap clipboard copy.

---

## 🚀 How to Run Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- `npm` or `bun`

### Installation
```bash
# 1. Clone repository & install dependencies
npm install

# 2. (Optional) Set your Gemini API Key in .env
# If omitted, TrustGuard will automatically use its internal local English NLP analyzer!
echo 'GEMINI_API_KEY="your-gemini-api-key-here"' > .env

# 3. Start the application
npm run dev
```

App will run on `http://localhost:3000`.

---

## 🧪 Quick Test Walkthrough

1. Open the app in **Parent Mode (Simple)**.
2. Click the test scenario button: **"1. Fake Police Digital Arrest"**.
3. Notice:
   - Risk score jumps to **96% (CRITICAL)**.
   - High-contrast alert banner explains: *"Under Indian law, there is NO legal process called Digital Arrest"*.
   - Extracted evidence highlights scammer UPI: `cbi.investigation.cell@sbi`.
4. Click **"Verify Safe-Word"** → choose *"They couldn't answer"*.
5. Click **"AI Decoy Bot"** → click *"Speak Decoy Line Aloud"* to test elderly audio response.
6. Scroll down to the **UPI Safety Simulator** → click *"Test UPI Transfer"*.
   - Watch the **Transfer Automatically Frozen!** screen appear.
   - Observe the 60-second cooldown timer.
   - Enter Demo PIN `4829` to test authorized bypass.
7. Switch to **Family Guardian Mode** at top-right to inspect caregiver telemetry and test the **"Remote Freeze Parent UPI"** toggle.
8. Click **"Export Dossier (JSON / TXT)"** to download the official 1930 cybercrime complaint.

---

## 🏛️ Architecture & Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, TypeScript, Tailwind CSS v4, Lucide React, Web Audio API, Web Speech API |
| **Backend** | Node.js, Express, tsx (`server.ts`) |
| **AI Brain** | Google Gemini 2.5 Flash (`@google/genai`) + Local Rule-Based NLP Fallback Engine |
| **Security** | Zero API keys exposed to browser; Last-Mile 2FA PIN cooldown; Web Speech in-browser processing |

---

*Built for PromptWars Fraud Shield Hackathon 2026.*
