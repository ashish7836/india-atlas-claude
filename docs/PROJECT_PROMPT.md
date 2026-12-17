# Prompt: India Builds atlas (dashboard + map)

Build me a single-page, premium, glassmorphic web app called **"India Builds: Infrastructure & Strategic Projects Atlas"** that tracks every important new, ongoing and proposed project and technology in India. Publish it as an artifact I can share.

## What it must cover (research it first with web search, current to today's date)
- **Cities and industry:** new and planned cities, tech cities, industrial corridors, PM MITRA textile parks, smart cities.
- **Deep tech:** semiconductors (every fab, OSAT and design hub), AI and supercomputing, quantum, biotech/pharma/medtech, data centres, big science, **telecom 5G/6G**, **robotics and automation**, **advanced materials and manufacturing (3D printing, rare earths, graphene)**, **cybersecurity**, and next-gen/emerging tech (hyperloop research, fusion research, eVTOL air taxis).
- **Strategic:** defence (all three services plus industry and corridors), aerospace, space (launchers, Gaganyaan, space station, lunar and planetary missions), shipbuilding, ocean and blue economy.
- **Transport:** airports, ports and waterways, bullet trains, RRTS/Namo Bharat, railways and station redevelopment, metros, expressways, bridges and tunnels.
- **Energy and resources:** power, green hydrogen, nuclear (including small modular reactors), critical minerals, water and irrigation, climate tech and storage, agri-tech.
- **Society:** civic, health, institutions, tourism, culture and sport.
- **Electric vehicles:** plants, batteries, e-bus and charging schemes, EV startups.
- **Startups across all fields**, with a selection of notable ones per field (no funding numbers).
- **Defence deals and procurement** for Army, Navy and Air Force: approved, contracted, delivered and proposed (for example the 114-aircraft Rafale MRFA, the Medium Transport Aircraft, Navy corvettes, submarines, Rafale M, Tejas Mk1A, P-8I, Defence Acquisition Council approvals). Show Acceptance of Necessity clearly as "approved, not yet a contract".

## Data model
- Each project: name, sector, status (`op` operational, `part` partly operational, `uc` under construction or contracted, `prop` proposed or approved), latitude, longitude, state, details, key facts, optional tags (`startup`, `deal`, `redev`, `army`, `navy`, `iaf`).
- Routes (bullet trains, metros, expressways, cables) are lines with a path of coordinates.
- National programmes have no coordinates: show them in lists and on the dashboard, not as markers.
- Add a gazetteer of about 160 cities and districts for search.
- Target 500+ entries. Use hedged wording where a source is a news report, and never invent figures.

## Dashboard (default view)
- Glassmorphic design, aurora gradient background, soft shadows, premium typography, dark and light themes (dark by default).
- Left sidebar with scroll-spy: Overview, All sectors, Defence and deals, Startups, Tech radar, Electric vehicles, Pipeline board.
- Overview: hero with "data as of" date and headline stats, KPI tiles, status donut, biggest sectors, top states.
- All sectors: tile per sector with a status mix bar. Click opens the map filtered to that sector.
- Defence: tabs for Army, Navy, Air Force, industry and corridors, plus status filters and detail cards.
- Tech radar: present, being built, and proposed or next-gen columns, filtered by technology.
- Pipeline board: Proposed, Ongoing and Completed columns with filters for airports, ports, rail and stations, metro, cities and redevelopment.
- Every card has "open on the map".

## Map view
- Leaflet with an embedded India state outline (no remote tiles), sea labels, state density shading and a dark or light theme.
- A different marker shape per sector group and a different glyph per sector, plus a status badge (tick, half, clock, dashed). Proposed items are dashed outlines. Routes are drawn as lines, animated when under construction.
- Marker clusters coloured by sector mix.
- Left panel, wide on desktop: an Area selector (state or city or district with a radius slider), status filter, and "kind" chips (Startups, Deals, Redevelopment, Army, Navy, Air Force). Below that, **sector cards on the left and the results list side by side**, each scrolling separately. A "Hide list" button collapses the list. On narrow screens the list replaces the sectors with a "Back to sectors" button. On mobile it becomes a bottom sheet.
- Multi-select sector cards (several at once), search with suggestions for states, cities, sectors and projects, and a detail card with nearby projects, previous and next, and copy link.

## Update button
- An "Update" button in the top bar that opens a dialog showing the data date and a copy-ready prompt that tells Claude to research what changed, edit the data in place, keep the format, and republish to the same artifact. (The page cannot fetch live data itself.)

## Quality bar
- Validate coordinates and duplicate names, syntax-check the script, test desktop, mid-width and mobile in both themes with screenshots, and fix layout bugs before publishing.
- Finish with a short summary, caveats, and a list of sources.


---

## Additions made after this prompt was written

- **Detail drawer:** clicking any card, row, tile or KPI in the dashboard opens details inside the dashboard. Only the "Show on map" buttons switch to the map view.
- **Government labs and agencies** (DRDO, ISRO, CSIR, DST, ICAR, ICMR, DBT, C-DOT) and **Global offers and co-development** (France, US, EU, UK, Japan, Russia and others) as two sectors.
- **Extra sectors:** telecom and 6G, next-gen tech, robotics, advanced materials, cybersecurity, geospatial, AR/VR, health-tech, climate tech, agri-tech, fintech, logistics and skills.
- **Startups:** about 185 Indian startups across all fields, plus a **Global startups** dashboard section (59 companies, tag `gsu`).
- **Update button:** opens a copy-ready prompt that asks Claude to re-research and republish the data.
