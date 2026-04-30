# Droid Diagnostic Terminal

A Star Wars-themed droid diagnostic and reprogramming terminal UI, designed as a prop for costume parties and events. Built as a Docker container serving a full-screen, touch-friendly web app.

---

## Features

- **24 droids** from the Star Wars universe, each with unique diagnostic modules and randomized health readouts
- **Animated diagnostic sequence** with typewriter-style terminal output
- **Reprogramming flow** — secret tap sequence unlocks a Rebel Alliance reprogramming terminal
- **Full-screen kiosk mode** via Chrome on macOS
- **Touch-optimized** for tablet use
- **Animated starfield** background
- Custom **Imperial** and **Rebel Alliance** SVG logos

---

## Droids Included

| ID   | Name                        | Classification                                    |
|------|-----------------------------|---------------------------------------------------|
| R2   | R-Series Astromech          | Astromech / Navigation Unit                       |
| C3   | Protocol Droid              | Etiquette / Translation Unit                      |
| BB   | BB-Series Astromech         | Spherical Astromech Unit                          |
| B1   | B1 Battle Droid             | Standard Infantry / Expendable Unit               |
| IG   | IG-Series Assassin Droid    | Bounty Hunter / Combat Unit                       |
| 21B  | 2-1B Medical Droid          | Surgical / Trauma Response Unit                   |
| VP   | Viper Probe Droid           | Long-Range Reconnaissance Unit                    |
| M6   | MSE-6 Mouse Droid           | Facility Maintenance / Courier Unit               |
| K2   | K-2SO Security Droid        | Imperial Security / Rebel Reprogrammed            |
| DKA  | Droideka Destroyer Droid    | Shield / Heavy Infantry Unit                      |
| B2   | B2 Super Battle Droid       | Heavy Infantry Unit                               |
| MG   | IG-100 MagnaGuard           | Grievous Personal Bodyguard Unit                  |
| GNK  | GNK Power Droid             | Mobile Power Generator Unit                       |
| BX   | BX-Series Droid Commando    | Elite Infantry / Special Operations               |
| DUM  | DUM-Series Pit Droid        | Podracer Maintenance / Pit Crew Unit              |
| FX   | FX-Series Medical Droid     | Medical Assist / Multi-Arm Surgical Unit          |
| BD1  | BD-1 Scout Droid            | Exploration / Companion Unit                      |
| DO   | D-O                         | Small Cone-Wheeled Companion Unit                 |
| L3   | L3-37                       | Self-Constructed Navigation / Rights Activist     |
| CH   | Chopper (C1-10P)            | Cantankerous Astromech / Ghost Crew Unit          |
| AP5  | AP-5                        | Imperial Inventory / Rebel Alliance Analyst       |
| BZD  | Pistoeka Sabotage Droid     | Buzz Droid / Hull Saboteur Unit                   |
| EV9  | EV-9D9 Overseer Droid       | Droid Overseer / Interrogation Unit               |
| RA7  | RA-7 Protocol Droid         | Imperial Intelligence / Death Star Droid          |

---

## Requirements

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- **macOS** with Google Chrome (for `start.sh` kiosk launch)
- **Windows 11** with Google Chrome (for `start.ps1` kiosk launch)

---

## Quick Start

### macOS — Start with browser (kiosk mode)
```bash
./start.sh
```

### Windows 11 — Start with browser (kiosk mode)
```powershell
.\start.ps1
```
> If PowerShell blocks the script, run once with:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

### Start Docker only (any OS)
```bash
docker compose up --build -d
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

### Stop
```bash
docker compose down
```

---

## Project Structure

```
droid-diagnostic/
├── app/
│   ├── index.html       # App shell
│   ├── app.js           # All droid data, diagnostics, and UI logic
│   ├── style.css        # Styles, animations, and theme
│   ├── imperial.svg     # Galactic Empire logo
│   └── rebel.svg        # Rebel Alliance logo
├── Dockerfile
├── docker-compose.yml
├── start.sh             # Launch script — macOS (Docker + Chrome kiosk)
├── start.ps1            # Launch script — Windows 11 (Docker + Chrome kiosk)
└── README.md
```

---

## Usage as a Party Prop

1. Run `./start.sh` on a tablet or laptop
2. Select a droid from the sidebar and tap **INITIATE DIAGNOSTIC**
3. The terminal runs a full diagnostic sequence with randomized results
4. After the diagnostic, tap the Imperial logo **6 times** to unlock the Rebel reprogramming terminal
5. Insert the droid-specific reprogramming media and tap **MEDIA CONNECTED — BEGIN**

> ⚠ WARNING: Under Imperial Decree 4792-C, the reprogramming of Imperial military droids for Rebel Alliance use is a Class-I war crime punishable by summary termination.

---

## Tech Stack

- **nginx:alpine** — static file server
- **Vanilla JS** (ES6+) — no frameworks
- **Google Fonts** — Orbitron, Share Tech Mono
- **Docker / Docker Compose**

---

*Coruscant Droid Systems Inc. — All rights reserved. Standard Galactic Year 22 BBY*
