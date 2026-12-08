# Team Sport Map

A map of France divided into sectors around the **nearest professional club stadium (or arena)**, season by season:

- Rugby: Top 14, Pro D2
- Football: Ligue 1, Ligue 2
- Basketball: Betclic Élite (formerly Pro A, Jeep Élite), Élite 2 (formerly Pro B)
- Handball: Starligue, Proligue
- Volleyball: Ligue A, Ligue B (men's)

## Features

- Divisions are labelled **Div. 1** and **Div. 2** for every sport, because league names change over time.
- One sport per map, divisions can be combined.
- Two maps side by side (synchronized view) to compare sports or seasons.
- Click on the map: popup with the nearest club in each division (logo, distance).
- Sectors: population and area of each sector; "empty" areas (more than X km from any club) hatched.
- PNG export of the map (or of both maps).
- Club card: stadium, capacity, divisions over the seasons, titles, logo.
- State kept in the URL: `?a=2025-26~rugby.top14.prod2~football.ligue1&b=2016-17~rugby.top14`.

The interface is in French.

## Development

Prerequisites: Node.js 24 or newer.

```bash
npm install
npm run dev           # http://localhost:5173
npm test              # unit tests (Vitest)
npm run lint          # ESLint
npm run format:check  # Prettier
npm run check-data    # data consistency check
npm run build         # generates dist/
npm run preview       # serves dist/ to verify the build
```

## Data

| File                                  | Content                                                                                                               |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `public/data/sports.json`             | sports, icon, divisions (labelled Div. 1 / Div. 2)                                                                    |
| `public/data/<sport>/clubs.json`      | clubs: name, color, Wikipedia link, logo, stadiums (`depuis` = first season in this stadium, lat/lon, capacity)       |
| `public/data/<sport>/saisons.json`    | division line-ups by season (club ids)                                                                                |
| `public/data/<sport>/champions.json`  | champion of each division by season                                                                                   |
| `public/data/france.geojson`          | simplified outline of mainland France and Corsica ([france-geojson](https://github.com/gregoiredavid/france-geojson)) |
| `public/data/population.json`         | ~5 km grid of land cells, `[ix, iy, inhabitants]` triplets (`tools/build_population.py`)                              |
| `public/data/logos/<sport>/<id>.webp` | 64 px logos, downloaded from the `logo` field (`tools/telecharger_logos.py`)                                          |

Line-ups and stadium coordinates come from Wikipedia; report or fix any error directly in the JSON files, then run `npm run check-data`.

Logos come from Wikimedia Commons / Wikipedia (source URL in the `logo` field); they are trademarks of their owners. After adding or changing clubs: `python3 tools/telecharger_logos.py`. Without a logo, a badge with the initials is shown.

To add a sport: one entry in `sports.json` and a `public/data/<sport>/` folder.

Sectors are Voronoi cells computed in a local equirectangular projection (negligible difference with the geodesic distance at the scale of France), clipped on display by an SVG `clipPath` of the outline of France. Population and areas are summed over the ~5 km grid (total area 551,654 km²). Displayed distances are straight-line (haversine).

## Deployment

The [`pages.yml`](.github/workflows/pages.yml) workflow audits dependencies, checks formatting, lints, tests, builds `dist/` and publishes it to GitHub Pages on every push to `main`. Enable _Settings → Pages → Source: GitHub Actions_ beforehand.

## Dependencies and licenses

- [Leaflet](https://leafletjs.com) (BSD-2-Clause), [d3-delaunay](https://github.com/d3/d3-delaunay) (ISC) for the Voronoi cells, [Turf](https://turfjs.org) (MIT) for the empty areas, [Pico CSS](https://picocss.com) (MIT, conditional build: panel and club card only).
- Base map: Plan IGN (Géoplateforme). Population: INSEE via geo.api.gouv.fr.

## License

MIT (see `LICENSE`).
