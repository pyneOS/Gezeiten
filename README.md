# Gezeiten · Tides

Kleine Web-App, die zeigt, ob am aktuellen Standort gerade Ebbe oder Flut ist.

- Standort per GPS oder Ortssuche
- Aktueller Wasserstand, steigend/fallend, Kurve über 24 Stunden
- Nächste Hoch- und Niedrigwasser
- Mondphase mit Springtide/Nipptide und Tidenhub
- Zuletzt gesuchte Orte (nur im eigenen Browser gespeichert)
- Als App auf dem Homescreen installierbar (Manifest + Icon)
- Badeampel (Gewitter, Wellen, Wind, Wassertemperatur, Niedrigwasser) und Sonnenuntergang mit Wasserstand
- Wetter und Meer (Open-Meteo), Hero mit Regen, Schnee, Sternen, Mond und Wellen je nach Wind
- Offline-Modus: Gezeiten werden auf dem Gerät berechnet (Service Worker `sw.js`; bei Daten-Updates `V` erhöhen)

## Daten

- **Gezeiten:** berechnet im Browser aus den harmonischen Konstanten der nächstgelegenen Pegelstation
  (bis 150 km) aus der [Neaps-Gezeitendatenbank](https://github.com/openwatersio/tide-database)
  (TICON-4, CC BY 4.0; NOAA u. a.), mit [@neaps/tide-predictor](https://github.com/openwatersio/neaps) (MIT).
  Stichprobe Koh Lanta, Dez. 2026: Abweichung zu seatemperatu.re 7–18 Minuten.
- **Ohne Pegel in der Nähe:** Modelldaten der [Open-Meteo Marine API](https://open-meteo.com/en/docs/marine-weather-api).
- **Ortssuche:** © OpenStreetMap-Mitwirkende (Nominatim), Open-Meteo Geocoding als Rückfall.

Nicht für die Navigation geeignet.

### Daten neu erzeugen

```sh
cd tools && npm install && npm run build
```

Erzeugt `data/index.json`, `data/t/*.json` (Stationskacheln) und `vendor/tide-predictor.min.js`.

Design angelehnt an die Apple-Vorlage aus [awesome-design-md](https://github.com/VoltAgent/awesome-design-md).
