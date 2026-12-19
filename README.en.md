# 🐝 Buzz Simulator

<p align="center">
  <a href="https://github.com/lucas-h-rosa/ftc-buzz-simulator">
    <img src="https://img.shields.io/badge/GitHub-ftc--buzz--simulator-181717?style=for-the-badge&logo=github">
  </a>
  <a href="https://www.linkedin.com/in/lucas-hochmann-rosa">
    <img src="https://img.shields.io/badge/LinkedIn-Lucas_Hochmann_Rosa-0A66C2?style=for-the-badge&logo=linkedin">
  </a>
  <a href="#-tech-stack">
    <img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  </a>
  <a href="#-tech-stack">
    <img src="https://img.shields.io/badge/Three.js-0.187-000000?style=for-the-badge&logo=threedotjs&logoColor=white">
  </a>
  <a href="#-tech-stack">
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white">
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-2ea44f?style=for-the-badge">
  </a>
</p>

<p align="center"><a href="README.md">🇧🇷 Português</a> · 🇺🇸 English</p>

> Design, program and play FTC - right in the browser. Built in partnership with **[WestSharksFTC #24823](https://www.westsharksftc.com/)**.

---

## ⚡ Quick Start

```bash
git clone https://github.com/lucas-h-rosa/ftc-buzz-simulator.git
cd ftc-buzz-simulator
npm install
npm run dev
```

To build and test the production version:

```bash
npm run build
npm run preview
```

---

## 📌 Overview

**Buzz Simulator** is a 3D simulator of the **BIOBUZZ™ presented by RTX** season (*FIRST*® Tech Challenge 2026-2027), entirely in Brazilian Portuguese. High school students practice strategy, driving, CAD and robot programming without needing the physical robot.

It runs in the browser on Windows, macOS, Linux, Chromebooks and tablets, **with no installation, no account and no server**. Everything stays on the device and, after the first visit, it works offline.

The source of truth for the rules is the official *BIOBUZZ Competition Manual*, version **TU07**.

> **Testing version (0.x):** rules, physics and scoring may still change between versions.

---

## ✨ Key Features

- **3D field with the manual's measurements:** 36 TILES, LOADING ZONES, GARDENS, the structure with two bistable HIVEs (±30°) and 4 FLOWERS; 40 POLLEN and 16 perforated NECTAR in the official starting layout (§10.3.1), with real physics.
- **Full match:** 30 s AUTO, 8 s transition and 2:00 TELEOP, with the official clock and buzzers.
- **Automatic scoring** of every line in Table 10-2 and the SWARM, POLLINATOR 1 and 2 RANKING POINTS.
- **Automatic fouls**, with a MAJOR FOUL credited to the opponent:
  - G410: NECTAR in a FLOWER before 1:00;
  - G402: touching an opponent while fully on their side during AUTO;
  - G405: launching an element out of the field, away from your own HIVE;
  - G421: PIN against the wall or another robot for more than 3 s (plus another MAJOR every 3 s).
- **Robots:** an 18 × 18 in practice robot (mecanum) and variants inspired by the public starter bots (goBILDA, REV DUO, AndyMark), with measurements taken from their CAD.
- **Bot robots:** a partner and up to 2 opponents (easy, medium or hard), with an automatic blue HUMAN PLAYER.
- **Match formats:** 1v1 against a bot, local duo against 2 bots, solo against 2 bots, bot team against bot team, and free practice. Your team number appears in the match.
- **Local duo:** each player drives their own robot with a controller. In the Follow Robot camera, the screen splits and follows both robots; each player can adjust their own camera.
- **Broadcast scoreboard** and final screen inspired by your HTML, using the authorized FIRST, BIOBUZZ/RTX and FTC logos, category summary and detailed breakdown; **replay** of the last 30 s and an exportable local **ranking**.
- **Event opening screen** when the site loads and a **compact in-match interface**: icon toolbar in the corner, controls and robot panel collapsed, resizable scoreboard.
- **Industrial warehouse** modeled in Blender: concrete floor, corrugated steel, steel frame, containers, mezzanine and bleachers with an audience (High preset). DRIVE TEAMS and HUMAN PLAYERS as beekeepers in full suits (pink for red, lavender for blue), plus **sounds**: the match cues (start, end of AUTO, 3-2-1 countdown, TELEOP start, FLOWERS released, final 30 s, end and results) are the FTC Live ones, and the rest (impacts, launch, crowd) are synthesized.
- **Arena built from the official CAD parts** (Medium and High presets): HIVE, frame and FLOWERS assembled in Blender from the AndyMark CAD, with the frame collision on the real geometry. The models are generated locally (`npm run field:parts` and `npm run field:models`, see `docs/visual-plan.md`) and stay out of the repository; without them, the game uses the parts generated in code.
- **Starter bots with the official CAD** as their visual (Medium and High), generated locally with `npm run robots:models`, and a **pause** menu: free in solo play and limited to 30 s per alliance with two players.
- **Arena in the video and CAD colors:** light-gray TILES, polycarbonate perimeter with black rails, green FLOWERS with yellow tops and HIVE CELLS framed in the alliance color.
- **Arena-style lighting:** soft shadows, reflections on metal and plastic, ambient occlusion and textured foam TILES, in three quality presets (Low, for Chromebooks, stays light).
- **Meet *FIRST*:** a page introducing *FIRST*®, the three programs and the *FIRST* CANOPY season challenges, its values, SESI as the operator in Brazil and how to join a team, linking to the official sites (no logos).
- **Controls** for keyboard, gamepad and touch; adjustable graphics quality for modest school computers.

---

## 🧭 Table of Contents

- [Architecture](#️-architecture)
- [Module Map](#️-module-map)
- [Tech Stack](#-tech-stack)
- [Match flow](#-match-flow)
- [Project Ground Rules](#-project-ground-rules)
- [Requirements](#️-requirements)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Usage](#️-usage)
- [Deploy and offline use](#-deploy-and-offline-use)
- [Disclaimer](#️-disclaimer)
- [Author](#‍-author)
- [License](#-license)

---

## 🏗️ Architecture

```text
ftc-buzz-simulator/
├── index.html
├── package.json
├── vite.config.ts
├── data/rules/biobuzz-tu07.json    # manual rules as data, with the cited page
├── docs/                           # analysis, roadmap, bots and starter bots
├── .github/workflows/deploy.yml    # clean build and GitHub Pages publishing
├── public/                         # icon, manifest, images and the warehouse (models/venue)
├── scripts/                        # STEP → GLB converter and offline plugin
│   └── blender/                    # warehouse, arena and starter bots built in Blender
└── src/
    ├── rules/      # typed reading of the rules file
    ├── scoring/    # pure scoring engine (Table 10-2)
    ├── match/      # clock, HUMAN PLAYER and match history
    ├── sim/        # physics: field, HIVE, FLOWER, elements and robot
    ├── game/       # match, autonomous routines, bots, fouls and replay
    ├── render/     # Three.js stage, scenery and sounds
    ├── input/      # keyboard, gamepad and touch
    ├── config/     # preferences and robot variants
    ├── ui/         # screens, Score Overlay and HUD
    └── styles/     # FIRST color tokens and styles
```

The scoring engine does not depend on 3D: it takes a "snapshot" of the match and returns points and RP, so each rule is tested in isolation. Physics runs at a fixed step: the same inputs give the same result.

---

## 🗺️ Module Map

| File | Purpose |
| ------ | ------ |
| `src/game/game.ts` | Match controller: phases, robots, bots, fouls, sounds and replay. |
| `src/scoring/scoring.ts` | Table 10-2 scoring, fouls and RANKING POINTS. |
| `src/game/fouls.ts` | Contact fouls (G402 and G421) from geometry. |
| `src/game/bot.ts` | Bot brain: collect, launch taking turns and park. |
| `src/sim/robot.ts` | Physical robot: drivetrain, intake, launcher and FLOWER mechanism. |
| `src/sim/hive.ts` / `src/sim/flower.ts` | Tipping HIVE (TIP) and FLOWER stack. |
| `src/ui/app.ts` | Navigation and the Play, Leaderboards, Meet FIRST and About screens. |
| `src/ui/home.ts` | Home page and the "Meet *FIRST*" page (programs, *FIRST* CANOPY season, values, SESI and how to join). |
| `scripts/step-to-glb.mjs` | Converts large STEP assemblies to GLB (`npm run cad:convert`). |
| `scripts/offline-plugin.mjs` | Generates the service worker that makes the app work offline. |

---

## 🧰 Tech Stack

**Language:** TypeScript 7, with strong typing for the rules.

**3D:** Three.js, which runs on the WebGL 2 of old Chromebooks.

**Physics:** Rapier (WebAssembly), fast and deterministic.

**Build and tests:** Vite 8 and Vitest.


**CAD:** `occt-import-js` (OpenCascade in WebAssembly) and `meshoptimizer`.

**Audio:** Web Audio API, with sounds synthesized in code and the FTC Live match cues in `public/sounds/ftclive/`.

**Modeling:** Blender 5 from the command line, for the warehouse, the arena and the starter bots.

**Font:** bundled Roboto, *FIRST*'s official font, which works offline.

---

## 🎮 Match flow

On the **Play** screen the team picks its number, event, robot, AUTO program (one of the samples), match format and bot level. Local formats include 1v1 against a bot, local duo against 2 bots, solo against 2 bots, bot team against bot team, and free practice. The match follows the manual:

| Phase | Duration | Who is in control |
| --- | --- | --- |
| AUTO | 30 s | Chosen sample program |
| Transition | 8 s | Robots stopped (G403) |
| TELEOP | 2:00 | Driver; with 1:00 left, FLOWERS and all NECTAR are released |

**Player 1 controls:**

| Action | Keyboard | Gamepad |
|---|---|---|
| Move | W A S D | left stick |
| Turn | Q / E | right stick |
| Reverse intake and eject elements (hold) | X | X |
| Launch the whole hopper in a burst | F | B |
| FLOWER mechanism: place (practice robot) or removal servo (REV DUO, AndyMark) | G | RB |
| Launcher aim | Automatic toward the HIVE opening; uses 20° as the robot reference and raises the angle when needed at short range | - |
| HUMAN PLAYER: introduce NECTAR | N | Y |
| Camera · restart · pause | C · R · Esc | Back · - · Start |
| Scoreboard: broadcast → large timer → driver → hidden | V | - |
| "Follow robot" camera: orbit / tilt / zoom | drag the mouse / wheel / double click resets | right stick ↕ tilts; R3 + ↔ orbits |

**Second player controls:** ↑/←/↓/→ move, J/L turn, hold O to reverse the intake and eject elements, Y launches (B on the second gamepad), and U uses the FLOWER. Intake is active by default. The tank-drive starter bots turn with A/D or the right stick and drive forward/back with W/S or the left stick. The setup screen includes an animated test for both controllers and an independent field-oriented option for each player. Audience 1 and Audience 2 cameras face opposite sides; Follow Robot splits the screen in Duo mode. With a second player and a Java TeleOp, gamepad1's keyboard A/B/X/Y buttons move to 1/2/3/4, and LB/RB to Z/X.

---

## 📐 Project Ground Rules

- Identifiers, file and folder names, rules JSON keys and technical log messages are in English.
- Interface text and documentation are in Brazilian Portuguese.
- Code comments are in Portuguese, reserved for non-obvious decisions - the "why", not the "what".
- Official FTC terms (POLLEN, NECTAR, HIVE, TIP, FLOWER, GARDEN, LOADING ZONE, LEAVE, PARK) follow the manual's spelling.
- Every implemented rule cites the manual section or page. Anything not in the manual is marked as an **assumption** in `data/rules/biobuzz-tu07.json`.

---

## ⚙️ Requirements

- **To play:** a modern browser with WebGL 2 and WebAssembly (current Chrome, Edge, Firefox or Safari).
- **To develop:** Node.js 20 or newer and npm 10 or newer.

---

## 🔧 Installation

```bash
npm install
```

---

## 🔐 Environment Variables

This project uses no environment variables. The application runs entirely in the browser and stores preferences and matches on the device itself (IndexedDB and localStorage).

---

## ▶️ Usage

| Command | What it does |
|---|---|
| `npm run dev` | Development server at `http://localhost:5173` |
| `npm test` | Scoring, clock, HIVE, FLOWER, bot, foul and replay tests |
| `npm run build` | Type-checks and builds the static site into `dist/` |
| `npm run preview` | Serves `dist/` locally for checking |
| `npm run cad:convert -- robot.step robot.glb` | Converts a large robot STEP into GLB |
| `npm run venue:model` | Rebuilds the warehouse in Blender (`public/models/venue`) |
| `npm run field:parts` and `npm run field:models` | Builds the arena from the official CAD in `cad/arena` (local, kept out of git) |
| `npm run robots:models` | Builds the starter bots from the CADs in `cad/robots` (local, kept out of git) |
| `npm run sounds:ftclive` | Refreshes `public/sounds/ftclive` from the installed, running FTC Live |

---

## 🌐 Deploy and offline use

The contents of `dist/` are a static site and can be published on any free host.

**GitHub Pages:** the `.github/workflows/deploy.yml` workflow runs the tests, builds and publishes on every push to `main`. To enable it, pick *GitHub Actions* as the source under *Settings → Pages*. The build runs from a clean checkout, so the official CAD and the manufacturers' starter bots never reach the site; the game uses its own models. The FTC Live sounds are part of the repository and are published with the site.

> Do not publish a `dist/` built on your machine if you ran `field:models` or `robots:models`: those files end up in the local build.

**Offline (PWA):** on the first visit, the service worker stores the app on the device (about 23 MB). After that, Buzz Simulator opens and plays without internet, and the browser offers "Install app".

---

## ⚠️ Disclaimer

- Buzz Simulator is an **independent project, not affiliated with or endorsed by *FIRST*®**. *FIRST*®, *FIRST*® Tech Challenge and BIOBUZZ™ are registered trademarks of For Inspiration and Recognition of Science and Technology (*FIRST*).
- The FIRST, BIOBUZZ/RTX and FTC logos used on the scoreboard came from the local FTC Live BIOBUZZ 2027 installation and are included with authorization confirmed by the author; see [public/branding/CREDITOS.md](public/branding/CREDITOS.md). The 12 FTC Live match sounds are also included (source and notice in [CREDITOS.md](public/branding/CREDITOS.md)); other assets are not reused. The 3D models and remaining icons were recreated for this project; the colors follow *FIRST*'s official palette. The manual and official CAD files are not redistributed.
- **Known limitations:**
  - the mass that tips the HIVE is not in the manual; the current value is a tunable assumption;
  - the exact position of the FLOWERS and zones was estimated from the manual's figures, until checked against the official CAD;
  - contact fouls are estimated from physics, with no referee: G405 intent is inferred from the launch direction;
  - vision is geometric: the camera sees tags by field of view, distance (up to 12 ft) and angle, with no occlusion by robots or elements and no noise; Limelight and custom (OpenCV) processors do not exist yet.
- The `dist/` directory is generated by the build and must not be committed.

Detailed documentation (in Portuguese): [roadmap](docs/phase-1-analysis.md) · [starter bots](docs/starter-bots.md) · [bot robots](docs/bots.md).

---

## 👨‍💻 Author

**Lucas Hochmann Rosa**

- Repository: <https://github.com/lucas-h-rosa/ftc-buzz-simulator>
- GitHub: <https://github.com/lucas-h-rosa>
- LinkedIn: <https://www.linkedin.com/in/lucas-hochmann-rosa>
- E-mail: contato.lucashrosa@gmail.com

In partnership with **WestSharksFTC #24823** (SESI SENAI Chapecó).

---

## 📄 License

Licensed under MIT. Feel free to use, modify and distribute it, keeping the copyright notice and crediting **Lucas Hochmann Rosa**.

---
