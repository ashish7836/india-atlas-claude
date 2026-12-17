# India Builds: Infrastructure & Strategic Projects Atlas 2026

**Live page:** https://ashish7836.github.io/india-atlas-claude/

An interactive atlas of what India is building and planning as of mid-December 2026: new cities, corridors, factories and fabs, metro and rail, airports and ports, defence programmes and deals, space, AI, quantum, robotics, energy, government labs, startups and international partnerships. It opens on a **dashboard** and has a full **map view**. Everything is in one self-contained HTML file with no build step needed to use it.

![Dashboard](docs/dashboard.png)

## What is in it

**746 entries in 45 sectors**, grouped like this:

| Group | Sectors |
|---|---|
| Cities & industry | New & industrial cities, tech cities & hubs, industrial corridors, textile parks (PM MITRA), electric vehicles & batteries, fintech, logistics tech |
| Deep tech | Semiconductors, AI & supercomputing, quantum, biotech/pharma/medtech, data centres, big science, telecom 5G/6G, next-gen tech, robotics, advanced materials, cybersecurity, geospatial, AR/VR, health-tech |
| Strategic | Defence, aerospace, space, shipbuilding, ocean & blue economy |
| Transport | Airports, ports & waterways, bullet train / high-speed rail, RRTS / Namo Bharat, railways, metro, roads and tunnels |
| Energy & resources | Energy & power, green hydrogen, nuclear, critical minerals, water, climate tech & storage, agri-tech |
| Research & global | Government labs and agencies, global offers and co-development |
| Society | Civic and institutions, tourism and culture, skills |

Status of each entry: **operational** (398), **partly operational** (59), **under construction or contracted** (161), **proposed or approved** (128).

Highlights:
- **Defence and deals:** programmes for the Army, Navy and Air Force with Acceptance of Necessity vs signed contract kept separate (for example the 114-aircraft Rafale MRFA, the Medium Transport Aircraft, Next Generation Corvettes, Project-75I, Rafale M, Tejas Mk1A). 34 deals tracked.
- **Startups:** about 185 Indian startups across space (Skyroot, Agnikul, EtherealX, Astrobase, AnduraX and more), drones and defence, chips, quantum, AI, robotics, health, EV, climate, agri and fintech, plus **59 global startups** with their India link where known.
- **Labs and agencies:** DRDO, ISRO, CSIR, DST, ICAR, ICMR, DBT, C-DOT.
- **Global offers:** engines, weapons, trade agreements, research programmes and investment from France, the United States, the EU, the UK, Japan, Russia, Germany, South Korea and others.

## How to use it

- **Dashboard (default):** Overview, All sectors, Defence & deals, Startups, Global startups, Tech radar, Labs & agencies, Global offers, Electric vehicles, Pipeline board. Filter chips are in each section.
- **Click anything** (a card, row, tile or number) to open its details in a side drawer **inside the dashboard**: description, key facts, status, location, related entries. The **Show on map** button is the only thing that switches to the map.
- **Map view:** pick several sectors at once, filter by status, type (startup, deal, redevelopment, Army, Navy, Air Force) and by state or city. The list sits beside the sector cards and can be hidden. Each sector has its own marker shape and icon.
- **Search** states, cities, sectors and projects from the top bar.
- **Update button:** the page cannot fetch live data by itself, so this opens a ready-made prompt for Claude to research what changed and republish.
- Dark and light themes, and a mobile layout.

![Detail drawer](docs/detail-drawer.png)
![Map](docs/map.png)

## Repository layout

```
index.html            built single-file page (this is what GitHub Pages serves)
src/
  template3.html      page shell, map and filter logic
  build4.py           patch + build script (reads the files below, writes the page)
  dash.html           dashboard skeleton
  dash.js             dashboard sections, detail drawer, update modal
  dash.css, dash2.css, dash3.css   styles (layout, premium polish, drawer)
  india.json          India outline used instead of map tiles
  data.js ... data10.js            all entries
docs/
  PROJECT_PROMPT.md   the prompt for this project, with later additions
```

## Rebuild after editing data

```
cd src
python3 build4.py          # writes India-Projects-Map.html
cp India-Projects-Map.html ../index.html
```

Commit and push; GitHub Pages republishes.

### Data format

Point entry: `[name, sector, status, lat, lon, state, details, facts, tags]`

- `status`: `op`, `part`, `uc` or `prop`
- `lat`/`lon` = `null` for national programmes or when a headquarters is not confirmed; those show in lists and the dashboard but have no map marker
- `tags`: `startup`, `gsu` (global startup), `deal`, `redev`, `army`, `navy`, `iaf`, `ag:<agency>` (labs), `sx:<field>` (global startups)
- Helpers: `D5(...)` generic entry, `SU(...)` Indian startup, `GS(...)` global startup, `LB(...)` government lab, `GL(...)` global offer

## Notes on accuracy

- Compiled from official releases (PIB, Ministry of Defence, Defence Acquisition Council, ministries), company announcements and news reports up to mid-December 2026.
- **Acceptance of Necessity is not a signed contract.** Values and dates are as reported and change often. Items marked "check" were not confirmed in the sources found.
- The startup lists are broad selections, not complete registers (India has about 440 registered space startups alone). Funding amounts are left out on purpose.
- Map tiles are not used. The page also runs where remote images are blocked. Leaflet and its marker-cluster plugin load from cdnjs.

## Credits

Built with Claude. Map engine: Leaflet 1.9.4 with markercluster 1.5.3.
