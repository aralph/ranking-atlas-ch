# 🗺️ ranking-atlas-ch

**Ranking Atlas** is an interactive data visualization platform for canton-level statistics in Switzerland. It aggregates and visualizes open government data to highlight regional differences on topics such as crime, justice, infrastructure, and social indicators.

This repository contains the frontend source code for the site hosted at [rankingatlas.ch](https://rankingatlas.ch), built using a modern web stack.

## 🚀 Features

- 🗺️ Interactive map of Switzerland with canton-level visualizations
- 📊 Data-driven rankings (e.g. violent crime per capita, court backlog)
- 🧭 Filter by year, topic, and metric
- 📂 Built using open datasets from BFS (Federal Statistical Office) and other public sources

## 🧱 Tech Stack

- **TypeScript**
- **Next.js** (React-based framework)
- **Tailwind CSS** (utility-first styling)
- **MapLibre GL** (open-source map rendering)
- **GeoJSON** (Swiss canton boundaries)

## 🛠️ Development Setup

```bash
git clone git@github.com:aralph/ranking-atlas-ch.git
cd ranking-atlas-ch
npm install
npm run dev
```
Then open http://localhost:3000 in your browser.

## 📁 Folder Structure

```
ranking-atlas-ch/
├── data/              # JSON/CSV datasets (violent crime, population, etc.)
├── components/        # React components
├── pages/             # Next.js routes
├── public/            # Static files (incl. GeoJSON map data)
├── styles/            # Tailwind & global CSS
├── README.md
└── ...
```

## 🧑‍💻 License

MIT. See `LICENSE`. 

## 📬 Contact

Created by Ralph Aeschimann

More at: [rankingatlas.ch](https://rankingatlas.ch)