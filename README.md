# India Builds: Infrastructure & Strategic Projects Atlas 2026

A single-file interactive atlas of India's new cities, corridors, factories, defence programmes, startups, labs and global partnerships. It has a dashboard view and a Leaflet map view. Data is as of mid-December 2026 and comes from official releases and news reports. Statuses, values and dates are as reported and change often.

- `index.html` is the built, self-contained page. Open it in a browser or serve it with GitHub Pages.
- `src/` holds the template, styles, dashboard code, the India outline (`india.json`) and the data files (`data.js` to `data10.js`).
- `docs/PROJECT_PROMPT.md` is the prompt used to build the project. It predates the labs, global offers and startup additions.

## Rebuild

```
cd src
python3 build4.py
```

This writes `India-Projects-Map.html` (and `template4.html`) into `src/`. Copy the result to `../index.html`.

## Data format

Point rows: `[name, sector, status, lat, lon, state, details, facts, tags]`. Status codes are `op`, `part`, `uc` and `prop`. A `null` latitude means a national programme or an unconfirmed headquarters, so there is no map marker. Startups are added with `SU()` and global startups with `GS()` (tag `gsu`).

Map tiles are not used because the page runs where remote images are blocked. Leaflet and markercluster load from cdnjs.

![Dashboard](docs/dashboard.png)
![Map](docs/map.png)
