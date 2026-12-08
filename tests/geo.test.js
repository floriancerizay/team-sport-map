import { describe, expect, it } from 'vitest';
import { construireSecteurs, plusProche, populations, zonesDesertes } from '../src/geo.js';

const SITES = [
  { lon: 2.35, lat: 48.86, couleur: '#ff0000' }, // Paris
  { lon: 5.37, lat: 43.3, couleur: '#ff0000' }, // Marseille
  { lon: -0.58, lat: 44.84, couleur: '#0000ff' }, // Bordeaux
];

describe('plusProche', () => {
  it('retourne le site le plus proche et sa distance à vol d’oiseau', () => {
    const r = plusProche(SITES, 48.58, 7.75); // Strasbourg
    expect(r.i).toBe(0);
    expect(r.km).toBeGreaterThan(390);
    expect(r.km).toBeLessThan(410);
  });

  it('retourne une distance nulle sur le site lui-même', () => {
    expect(plusProche(SITES, 43.3, 5.37)).toEqual({ i: 1, km: 0 });
  });
});

describe('construireSecteurs', () => {
  it('donne une cellule et une couleur par site', () => {
    const s = construireSecteurs(SITES);
    expect(s.cellules).toHaveLength(3);
    expect(s.cellules.every((c) => c?.geometry.type === 'Polygon')).toBe(true);
    expect(s.couleurs.every((c) => /^#[0-9a-f]{6}$/.test(c))).toBe(true);
  });

  it('distingue deux voisins de même couleur', () => {
    const s = construireSecteurs(SITES);
    expect(s.couleurs[0]).not.toBe(s.couleurs[1]);
  });

  it('garde deux cellules pour deux clubs dans le même stade', () => {
    const s = construireSecteurs([SITES[0], { ...SITES[0] }, SITES[1]]);
    expect(s.cellules.filter(Boolean)).toHaveLength(3);
  });
});

describe('populations', () => {
  it('somme les habitants de chaque cellule de la grille dans le secteur le plus proche', () => {
    const s = construireSecteurs(SITES);
    // deux cellules : une à Paris, une à Marseille (pas de 0,05°)
    const grille = { pasLon: 0.05, pasLat: 0.05, cellules: [47, 977, 1000, 107, 866, 500] };
    const r = populations(s, SITES, grille, 50);
    expect(r.parSecteur).toEqual([1000, 500, 0]);
    expect(r.isoles).toBe(0);
    expect(r.surfaces[0]).toBeGreaterThan(0);
  });
});

describe('zonesDesertes', () => {
  it('ne garde que la partie des cellules au-delà du rayon', () => {
    const s = construireSecteurs(SITES);
    const zones = zonesDesertes(s, SITES, 100);
    expect(zones.type).toBe('FeatureCollection');
    expect(zones.features.length).toBeGreaterThan(0);
  });
});
