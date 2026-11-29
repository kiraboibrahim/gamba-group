# GAMBA GROUP website

Astro 7 + Tailwind 4 static site for GAMBA GROUP of Companies.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Changing content

All content lives in `src/data/`; pages read from it.

| File | What it holds |
| --- | --- |
| `site.ts` | Name, tagline, regions, contact details, WhatsApp number, menu |
| `companies.ts` | Group companies on the home page (logos in `src/assets/logos/`) |
| `divisions.ts` | Divisions and their pages; `icon` is a Lucide icon name (logos in `src/assets/logos/`) |
| `team.ts` | Team cards, in display order (photos in `src/assets/team/`) |
| `gallery.ts` | Mining, Food and Humanitarian albums (photos in `src/assets/gallery/<album>/`); the Group Album collects them all. An album with no photos is hidden |

To add a logo or photo, put the file in the folder above, import it at the top of the data file and set it on the entry:

```ts
import miningCongo from '../assets/logos/mining-congo.png';
{ name: 'GAMBA BUSINESS GROUP Mining Congo S.A', country: 'DR Congo', logo: miningCongo },
```

Until a logo or photo is added, the card shows the initials.

## Contact form

Set `PUBLIC_FORM_ENDPOINT` (a Web3Forms or Formspree URL) in `.env`. Without it, the form opens the visitor's email app addressed to the group email.

## Gallery photos and videos

Humanitarian photos are picked up automatically: any `src/assets/gallery/humanitarian/photo-NN.jpg` appears in name order.
A video goes in `public/videos/video-NN.mp4` with a still at `src/assets/gallery/humanitarian/video-NN-poster.jpg`.
Shrink videos before adding them, e.g.:

```sh
ffmpeg -nostdin -i input.mp4 -vf "scale='min(1280,iw)':-2" -c:v libx264 -crf 28 -movflags +faststart -c:a aac -b:a 96k public/videos/video-12.mp4
ffmpeg -nostdin -ss 1 -i input.mp4 -frames:v 1 src/assets/gallery/humanitarian/video-12-poster.jpg
```

## Contact form links

`/contact?topic=careers&division=mining` opens the form with those choices made. Topics: `general`, `partnership`, `media`, `careers`; divisions use their slug.
