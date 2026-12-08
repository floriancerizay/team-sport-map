import { describe, expect, it } from 'vitest';
import { clubsActifs, frise, liguesDisponibles, stadePour, titres } from '../src/data.js';

const conf = {
  ligues: [
    { id: 'pro', nom: 'Pro A', noms: [{ depuis: '2021-22', nom: 'Élite' }] },
    { id: 'nat', nom: 'Nationale' },
  ],
};
const club = (id, ...stades) => ({ id, stades });
const donnees = {
  clubs: new Map([
    ['a', club('a', { depuis: '2000-01', nom: 'Ancien' }, { depuis: '2021-22', nom: 'Nouveau' })],
    ['b', club('b', { depuis: '2000-01', nom: 'B' })],
  ]),
  saisons: {
    '2020-21': { pro: ['a'], nat: ['b'] },
    '2021-22': { pro: ['a', 'b'] },
  },
  champions: { '2021-22': { pro: 'b' } },
};

describe('stadePour', () => {
  it('prend le dernier stade en service cette saison-là', () => {
    expect(stadePour(donnees.clubs.get('a'), '2020-21').nom).toBe('Ancien');
    expect(stadePour(donnees.clubs.get('a'), '2022-23').nom).toBe('Nouveau');
  });
});

describe('liguesDisponibles', () => {
  it('ne garde que les divisions disputées, avec le nom stable et le nom de la saison', () => {
    expect(liguesDisponibles(donnees, conf, '2020-21').map((l) => l.nomEpoque)).toEqual([
      'Pro A',
      'Nationale',
    ]);
    expect(liguesDisponibles(donnees, conf, '2021-22')).toEqual([
      { id: 'pro', nom: 'Pro A', nomEpoque: 'Élite', periode: '2021-22', niveau: 1 },
    ]);
  });
});

describe('clubsActifs', () => {
  it('liste les clubs des divisions retenues', () => {
    const actifs = clubsActifs(donnees, conf, '2020-21', ['nat']);
    expect(actifs.map((a) => a.club.id)).toEqual(['b']);
    expect(actifs[0].niveau).toBe(2);
  });
});

describe('frise', () => {
  it('donne la division du club pour chaque saison', () => {
    expect(frise(donnees, conf, 'b').map((f) => f.niveau)).toEqual([2, 1]);
  });
});

describe('titres', () => {
  it('liste les titres du club', () => {
    expect(titres(donnees, conf, 'b')).toEqual([
      {
        saison: '2021-22',
        ligue: { id: 'pro', nom: 'Pro A', nomEpoque: 'Élite', periode: '2021-22', niveau: 1 },
      },
    ]);
  });
});
