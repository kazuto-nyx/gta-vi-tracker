# 🏎️ GTA VI PC Port Race — 24/7 Live Telemetry Dashboard

> **Who gets Grand Theft Auto VI running on PC first?**  
> A `1920×1080` real-time broadcast dashboard and OBS Studio browser overlay built by **Kazuto Kirigaya (`kazuto-nyx`)**.

🔴 **[Launch Live Dashboard](https://kazuto-nyx.github.io/gta-vi-tracker/)**

---

## ⚡ Features

- **5-View Automated Broadcast Stage** — Smoothly rotates across **Forecast**, **Main Race Leaderboard**, **Live Chat Voting**, **GitHub Pull Requests**, and **Project Spotlight** (or switch manually via top scene pills).
- **Live PortWatch Telemetry** — Pulls real-time build scores, FPS benchmarks, playable estimates, and milestone progress from `portwatch-vi.xyz`.
- **GitHub Repository & PR Monitor** — Tracks stars, commits, and recent pull requests across active community PC port repositories with pop-up new-PR banners.
- **YouTube Live Integration** — Connects to YouTube Data API v3 for live **Subscriber Goal** and **Like Goal** progress bars, live chat feed, and viewer prediction voting (`!belobug`, `!cgbj`, `!nvidia`, `!victory`, `!xcl`).
- **OBS-Ready Persistence** — Built at `1920×1080` with zero backend required; API keys, tokens, custom avatar, and goals save locally in `localStorage`.

---

## 🛠️ Setup & OBS Configuration

1. **Open the Live Tracker**  
   Visit **[kazuto-nyx.github.io/gta-vi-tracker](https://kazuto-nyx.github.io/gta-vi-tracker/)** or add it as a **Browser Source** in **OBS Studio** (`Width: 1920`, `Height: 1080`).
2. **Configure APIs & Stream Goals**  
   In OBS, right-click the Browser Source → **Interact**, click **YT / API** in the top-right header, and enter:
   - **YouTube Data API v3 Key**, **Channel @Handle / UC ID**, and **Live Video ID**
   - **Subscriber Goal** and **Like Goal** targets
   - **GitHub Personal Access Token** *(optional, recommended to raise the GitHub API rate limit from 60 to 5,000 req/hr)*
3. **Save & Sync**  
   Click **Save & Sync All** to store settings locally in your browser/OBS profile.

---

## 💬 Live Chat Commands

| Command | Action |
| :--- | :--- |
| `!belobug` / `!cgbj` / `!nvidia` / `!victory` / `!xcl` | Cast a vote for which contender reaches playable first |
| `!eta` | Display current playable forecast countdown |
| `!leader` | Show the current `#1` contender and score |
| `!fps` | Show the highest verified FPS milestone |

---

## 🛡️ Disclaimer

This project is an informational telemetry and community progress tracker only. **No game files, binaries, or downloads are hosted or distributed here.**

---

**Built by [Kazuto Nyx](https://github.com/kazuto-nyx)** ⚔️
