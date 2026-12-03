# Delivez.com

The Delivez website on Next.js 16 (App Router, TypeScript). Right now it has one page:
the home page. More pages are added the same way (see "Adding a page").

## Folder structure

```
src/
  app/                        ← PAGES. In Next.js the folder path is the URL.
    page.tsx                  ← home page  →  /
    layout.tsx                ← <html> and <body> shared by every page
    sitemap.ts, robots.ts     ← /sitemap.xml and /robots.txt
  components/
    layout/                   ← parts shared by every page
      Header.tsx              ← top bar: logo, menu, "Book Now" button
      BookOptions.tsx         ← contents of the "Book Now" panel (header + mobile menu)
      LogoMark.tsx            ← Delivez logo (SVG)
      MobileDrawer.tsx        ← slide-in menu on phones
      Footer.tsx
      HelpWidget.tsx          ← "Help & Support" chat button
      PageScripts.tsx         ← runs the page's browser scripts (public/js) in order
    home/                     ← one file per home page section, top to bottom
      Hero.tsx, TrackShipment.tsx, Services/ (one file per service panel), Pains.tsx,
      Finder.tsx, HowItWorks.tsx, TwoWays.tsx, Industries.tsx, Platform.tsx,
      Guarantees.tsx, Reliability.tsx, Conversation.tsx, Pricing.tsx,
      DedicatedNetwork.tsx, DroneDelivery.tsx, WhyDelivez.tsx,
      LiveNetwork/ (animated demo shown in an iframe), Meetings.tsx,
      CustomSolution.tsx, Explore.tsx
      seo.ts                  ← home page title, description, social cards, structured data
  styles/
    home.css                  ← imports every style file below, IN ORDER (order matters)
    base/  site/  layout/  home/   ← styles split by area; file names say what they style
  types/css.d.ts              ← lets style={{ "--x": ... }} type-check

public/
  img/                        ← images (img/v6/..., img/logo/...)
  js/layout/, js/home/        ← browser scripts: menus, footer links, carousels, animations
  favicon.svg
```

## How the home page is put together

`src/app/page.tsx` imports the header, each section and the footer, and places them in
order. Each section is a component file in `src/components/home/`. Styles come from
`src/styles/home.css`. The interactive parts (menus, carousels, counters, chat) are the
scripts in `public/js/`; `page.tsx` lists them in `SCRIPTS`, and `PageScripts` runs them
once after the page loads. They find elements by `id` and `class`, so keep those when you
edit markup.

## Editing

| To change | Edit |
|---|---|
| Text, links, images of a section | that section's file in `src/components/home/` |
| Order of sections, add or remove one | `src/app/page.tsx` |
| Header, Book Now panel, footer, help button | `src/components/layout/` |
| Menu items (header menu, mobile menu, footer columns, Explore list) | `public/js/layout/menu-data.js` |
| Colours, spacing, fonts | the matching file in `src/styles/` |
| Title, description, Google/social preview | `src/components/home/seo.ts` |
| Animations and interactive parts | the matching file in `public/js/` |

Style files are imported in `src/styles/home.css`; later files override earlier ones, so
add a new file at the end of that list. Images go in `public/img/` and are referenced as
`img/<path>` (or `/img/<path>`).

## Adding a page

A page at `/careers/` is the file `src/app/careers/page.tsx`. Put its sections in
`src/components/careers/`, reuse `Header`, `Footer` and `HelpWidget` from
`src/components/layout/`, and add its URL to `src/app/sitemap.ts`.

The home page links to many pages (`/careers/`, `/one/`, ...) that are not in the project
yet; those links show the 404 page until the page is added. The original HTML of all
those pages is kept outside the project in `D:\Delivez_Other_Pages_Backup\site\pages\`.

## Commands

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # production server
```

## Requirements

- Node.js 20.9 or newer (`node -v`)
- npm (comes with Node.js)

## Run on a server (clone and start)

```
git clone <your-repo-url> delivez
cd delivez
npm ci                 # installs exactly the versions in package-lock.json
npm run build          # builds the site into .next/
PORT=3000 npm start    # starts the site on port 3000
```

Open `http://<server-ip>:3000`. On Windows PowerShell use `$env:PORT=3000; npm start`.

To keep it running after you log out, use a process manager, for example pm2:

```
npm install -g pm2
pm2 start npm --name delivez -- start
pm2 save
```

To update the server after new commits:

```
git pull
npm ci
npm run build
pm2 restart delivez
```

## Azure App Service

1. Create a Web App: Publish "Code", Runtime "Node 22 LTS" (or newer), OS Linux.
2. Deployment Center: connect the GitHub repository and branch `main`.
   Azure runs `npm install` and `npm run build` on each push.
3. Configuration, Startup Command: `npm start`.
4. Do not set a port: Azure gives the app a `PORT` variable and `npm start` uses it.
5. Settings that would go in a `.env` file go in Settings, Environment variables.

## Environment variables

`.env.example` lists the settings the site understands (none are needed today). Copy it
to `.env` and fill in values; `.env` files are not committed to git. The port is not set
in `.env`: Next.js reads it from the server's `PORT` variable or from `next start -p`.
