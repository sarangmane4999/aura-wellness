# AURA Wellness — Mindful Health & Fitness

[![HTML5](https://img.shields.io/badge/HTML5-Editorial_Web_App-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Design_System-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.4.0-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)
[![Font Awesome](https://img.shields.io/badge/Font_Awesome-6.5.0-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white)](https://fontawesome.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Helper_Script-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

> An editorial, calm-first health, nutrition, and fitness companion featuring a 7-step personalized onboarding flow, tailored 7-day Indian meal plans, guided functional workouts, daily habit & hydration tracking, and Chart.js progress analytics.

---

## Project Description

**AURA Wellness** reimagines fitness tracking away from noisy, cluttered dashboards into a warm editorial workspace inspired by luxury wellness journals. Users complete a 7-step profile setup (age, height, weight, goals, activity level, diet preference) and receive personalized daily calorie targets, meal plans, home workouts, hydration/habit rings, and an interactive wellness coach — all persisted locally in the browser with zero server dependencies.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend UI** | HTML5, CSS3 custom design system (`#F7F5EF` warm ivory & `#26352D` forest palette + Dark Mode), Vanilla JavaScript |
| **Typography & Icons** | Google Fonts (`Playfair Display`, `Plus Jakarta Sans`), Font Awesome `6.5.0` |
| **Visualizations** | Chart.js `4.4.0`, SVG progress rings |
| **Data & Tooling** | Browser `localStorage` (`hf_profile`, `hf_settings`, draft resume), Node.js cleanup utility (`clean_text.js`) |

---

## Key Features

- **7-Step Guided Onboarding**: Resumable multi-step setup (`hf_onboarding_draft`) calculating approximate BMI context, daily nutrition targets, and focus mode.
- **Today's Editorial Dashboard**: Progress rings for daily meals and workouts, hydration tracker (`+250ml` quick log), habit checklist, and streak stats.
- **Tailored 7-Day Nutrition & Workouts**: Dedicated **Nutrition** (`meals`) and **Workouts** (`workout`) views with structured home routines (`HOME_WORKOUT_NINE`) and meal plans.
- **Progress Analytics & Journal**: Chart.js trend visualizations (`tracker`), daily reflections, and history lookup.
- **Wellness Coach Chat & Theme Switcher**: Built-in interactive assistant view (`ai`) with a clean backend integration stub, plus desktop sidebar & mobile bottom navigation.

---

## Screenshots & Demo

### Editorial Wellness Dashboard
![AURA Wellness Dashboard](screenshots/app-dashboard.png)

---

## Keyboard Shortcuts

| Key | Context | Action |
|---|---|---|
| `Enter` | AI Coach Chat input | Send message |
| `Shift` + `Enter` | AI Coach Chat input | Insert a new line |

---

## Development Process

1. **Design System First**: Built a cohesive token-based palette (`--ivory`, `--sage`, `--forest`, `--stone`) combining serif editorial headings (`Playfair Display`) with crisp sans-serif UI text (`Plus Jakarta Sans`).
2. **Client-Side State Router**: Implemented hashless single-page routing (`Today`, `Nutrition`, `Workouts`, `Progress`, `AI Coach`, `Profile & Settings`) and draft-preserving onboarding in `localStorage`.
3. **Code Hygiene**: Used a Node.js helper (`clean_text.js`) to refine copy and remove redundant UI clutter while keeping the frontend self-contained in [`index.html`](index.html).

---

## What I Learned

- Structuring a large multi-view single-page application cleanly with vanilla JavaScript state helpers and responsive desktop/mobile navigation shells.
- Designing calm, typography-led health interfaces with SVG progress rings and Chart.js data visualizations.
- Writing clean API-ready integration stubs (`generateAIResponse`) that avoid exposing secrets in client code.

---

## Future Improvements

- Connect `generateAIResponse` to a lightweight backend proxy (FastAPI / Cloudflare Worker) for live personalized coaching.
- Add exportable CSV/PDF weekly wellness & nutrition summaries.
- Modularize sections of `index.html` into separate ES modules for maintainability.

---

## Installation & Setup

```bash
git clone https://github.com/sarangmane4999/aura-wellness.git
cd aura-wellness
```

Open [`index.html`](index.html) directly in any modern browser, or serve locally:

```bash
python -m http.server 8000
```

Then visit **http://localhost:8000**.

---

## Live Demo

Runs locally in any browser with zero setup and is immediately compatible with static hosting (such as GitHub Pages).

---

## License

Licensed under the [MIT License](LICENSE).
