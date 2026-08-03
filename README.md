# Back to Being

Expo (React Native) app built from the **Back to Being — App Design** Figma file.
One codebase runs on iOS, Android and the web, and ships to the App Store via
EAS Build.

## Draaien

```bash
npm install
npm run web     # testen in de browser
npm start       # QR-code scannen met Expo Go op je telefoon
```

Ga naar **`/dev/screens`** voor een overzicht van alle schermen met hun
bouwstatus — handig om snel elk scherm te openen zonder de flow te doorlopen.

## Schermen

| Route | Scherm | Figma |
| --- | --- | --- |
| `/` | Inlogscherm | 79:553 |
| `/onboarding` | Onboarding | 81:553 |
| `/voorwaarden` | Algemene voorwaarden | 82:553 |
| `/disclaimer` | Disclaimer (modal) | 83:553 |
| `/(tabs)/dashboard` | Home — Dashboard | 90:555 |
| `/(tabs)/tips` | Tips | — geen design |
| `/(tabs)/checkin` | Check in | — geen design |
| `/(tabs)/challenges` | Challenges | 70:525, niet meer in de file |
| `/(tabs)/profiel` | Profiel | 86:553 |
| `/quote` | Dagelijkse quote | 92:636 |
| `/weerbericht` | Weerbericht vragenlijst | 179:8358 |
| `/overzicht` | Overzichtspagina | 137:1105 |
| `/instellingen` | Instellingen | 85:553 |

## Nog toe te voegen: de afbeeldingen

De sessie die deze schermen bouwde kon Figma's asset-CDN niet bereiken — die is
geblokkeerd door het egress-beleid van de omgeving. Alle layout, kleuren en
typografie staan er, maar de illustraties en iconen niet.

Elk ontbrekend asset is in de code al gereserveerd met de exacte afmetingen uit
Figma, dus er verschuift niets zodra ze erin gaan. Zo voeg je ze toe:

1. Exporteer uit Figma op **3x**, als PNG.
2. Zet het bestand in `assets/figma/`.
3. Haal de bijbehorende regel in [`src/assets/registry.ts`](src/assets/registry.ts)
   uit commentaar.

Benodigd:

| Sleutel | Waar | Figma-node |
| --- | --- | --- |
| `nav/home`, `nav/tips`, `nav/checkin`, `nav/challenges`, `nav/profiel` | Navigatiebalk | 70:6858 |
| `login/gradient-hero` | Inlogscherm | 79:554 |
| `onboarding/gradient-hero` | Onboarding | 81:554 |
| `voorwaarden/gradient-hero` | Voorwaarden | 82:553 |
| `disclaimer/gradient-achtergrond` | Disclaimer | 83:554 |
| `dashboard/gradient-hero` | Dashboard | 90:556 |
| `overzicht/gradient-hero` | Overzichtspagina | 137:1106 |
| `icon/sparkle` | Dashboard | 90:560 |
| `icon/quote-mark`, `icon/quote-mark-large` | Quote-kaarten | 90:3559 |
| `weather/zon`, `weather/wolk`, `weather/regen`, `weather/onweer` | Weerkeuze | 98:631 e.v. |
| `profiel/avatar` | Profiel | 86:558 |
| `weerbericht/illustratie` | Weerbericht | 179:8365 |
| `overzicht/illustratie-inchecken`, `overzicht/illustratie-hulplijn`, `overzicht/tip-1..3` | Overzichtspagina | 196:8550, 196:8003 |

## Structuur

```
app/                    routes (expo-router, file-based)
  _layout.tsx           root stack, laadt de fonts
  index.tsx             inlogscherm
  (tabs)/               de vijf tabbladen met de zwevende navigatiebalk
  dev/screens.tsx       overzicht van alle schermen
src/
  theme/tokens.ts       kleuren, fonts, spacing uit Figma
  components/           Pill, Field, FigmaImage, TabBar, ScreenStub
  data/                 dummy-data voor het prototype
  screenIndex.ts        de sitemap, voedt /dev/screens
  assets/registry.ts    koppelt Figma-assets aan bestanden
```

Fonts (Averia Serif Libre, Open Sans) komen via `@expo-google-fonts` uit npm en
zitten dus al in het project.
