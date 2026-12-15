// Erzeugt aus der Neaps-Gezeitendatenbank kleine Kacheln für den Browser:
//   ../data/index.json        [lat, lon, kachel] je Station (für die Suche nach der nächsten Station)
//   ../data/t/<kachel>.json   vollständige Stationsdaten einer 10°-Kachel
import {stations} from '@neaps/tide-database';
import {mkdirSync, writeFileSync, rmSync} from 'node:fs';

const OUT = new URL('../data/', import.meta.url);
rmSync(OUT, {recursive: true, force: true});
mkdirSync(new URL('t/', OUT), {recursive: true});

const r = (v, n = 4) => Math.round(v * 10 ** n) / 10 ** n;
const tileOf = (lat, lon) => `${Math.floor(lat / 10) * 10}_${Math.floor(lon / 10) * 10}`;
const tiles = {}, index = [];

for (const s of stations) {
  if (s.kind !== 'tide' || !s.harmonic_constituents?.length || !s.datums || !('MSL' in s.datums)) continue;
  const t = tileOf(s.latitude, s.longitude);
  (tiles[t] ||= []).push({
    id: s.id, name: s.name, region: s.region, country: s.country,
    latitude: r(s.latitude), longitude: r(s.longitude),
    type: s.type, chart_datum: s.chart_datum,
    source: {name: s.source?.name},
    datums: Object.fromEntries(Object.entries(s.datums).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, r(v)])),
    harmonic_constituents: s.harmonic_constituents.map(c => ({name: c.name, amplitude: r(c.amplitude, 5), phase: r(c.phase, 3)})),
    ...(s.offsets ? {offsets: s.offsets} : {}),
  });
  index.push([r(s.latitude, 3), r(s.longitude, 3), t, tiles[t].length - 1]);
}
for (const [t, list] of Object.entries(tiles)) writeFileSync(new URL(`t/${t}.json`, OUT), JSON.stringify(list));
writeFileSync(new URL('index.json', OUT), JSON.stringify(index));
console.log(`${index.length} Stationen in ${Object.keys(tiles).length} Kacheln`);
