# The Strengths Deck

An interactive web-based card deck and print-ready workshop resource created for **GAP Skills — Module 1: Discovering Your Unique Design (Activity 4)**. It helps players move past vague labels like *"I am hardworking"* by pairing concrete strengths with real-world examples and evidence-based prompts.

---

## Features

- **16-Card Deck Across 4 Pillars:** Color-coded cards organized into four balanced categories:
  - **Analytical & Problem-Solving:** *Diagnostic Patience, Algorithmic Thinking, Observation, Resourcefulness*
  - **Execution & Craft:** *Initiative, Persistence, Precision, Systems Thinking*
  - **Communication & Leadership:** *Active Listening, Calm Under Pressure, Constructive Candor, Accountability*
  - **Creative & Exploratory:** *Curiosity, Lateral Thinking, Synthesis, Adaptability*
- **Four Required Card Elements:** Every card defines a **Strength Name**, **Short Explanation**, **Real-World Example**, and **Evidence Prompt**.
- **Interactive Focus Stage:** Click any card or use **Draw Card** to open a 3D flip stage with keyboard navigation (`←`, `→`, `Space`, `Esc`) and live reflection note capture.
- **Built-in Instruction Sheet:** One-page facilitator and player guide covering *Solo Portfolio Audit*, *Pair Interview*, and *Team Blind-Spot Spotter* modes, with one-click text copy.
- **User Test & Revision Log:** Drawer for recording peer test sessions, cards tested, clarity feedback, and revisions, with a single-click export that copies your test log, reflection notes, and instruction sheet for portfolio submission.
- **Print-Ready Sheet Layout:** Switch to **Print / Sheet Layout** (or press `Ctrl/Cmd + P`) to generate a 5-page A4 print/PDF layout—Page 1 is the 1-page instruction sheet, and Pages 2–5 lay out all 16 cards in a 2×2 dashed cut grid.
- **Light & Dark Mode:** Toggle themes directly from the header; preferences persist via `localStorage`.

---

## How the Game Works

**Core Rule:** *No generic claims—every strength requires real-life evidence.* If a player cannot name a specific moment, date, or action to back up a card, they keep drawing until they find one they can prove.

### Three Ways to Play

1. **Mode A: Solo Portfolio Audit (15 Minutes)**  
   Spread all 16 cards face-up (or browse the interactive grid). 
   Pick **3 cards** you can prove with a specific story from school, volunteering, technical builds, or home life. 
   Write down what happened, what exact action you took, and the result—skipping vague adjectives.
2. **Mode B: Pair Interview & Evidence Check (20 Minutes)**  
   Player A draws **3 random cards** (using **Draw Card** or a physical deck) and reads each card's Evidence Prompt aloud to Player B. Player B answers with a real-life example. 
   Player A asks one follow-up question (e.g., *"What exact step did you take first?"*) to verify the evidence before switching roles.
3. **Mode C: Team Blind-Spot Spotter (25 Minutes)**  
   In groups of 3–4, deal 4 cards per person. Instead of picking strengths for yourself, award **1 card** to another teammate and cite a specific moment you witnessed them demonstrate that strength during a project or rehearsal.

---

## Project Structure

```text
Strength-Cards/
├── index.html     # Main layout, modals, test log drawer, and Tailwind CDN config
├── style.css      # 3D flip transitions, tactile dot pattern, and @media print rules
├── script.js      # Card data model, filtering, flip stage, print renderer, and test log logic
└── README.md      # Project documentation
```

---

## How to Run Locally

1. Clone or download this repository.
2. Open `index.html` in any modern web browser (no build step or server required).
2. To print physical cards or export a PDF, click Print / Sheet Layout in the top bar and select Print / Save as PDF (A4 portrait recommended).

---

## Module 1 Portfolio Deliverables

- **16-Card Prototype:** Available digitally (interactive grid + 3D focus stage) and as a printable 4-page cut grid.
- **1-Page Instruction Sheet:** Accessible via the Instruction Sheet button and Page 1 of the print layout.
- **User Test Evidence:** Logged through the User Test Log drawer (minimum of 2 peer testers recommended, with at least 1 documented revision).
