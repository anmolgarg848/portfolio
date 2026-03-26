# Portfolio Website

A premium one-page portfolio built with Next.js App Router, Tailwind CSS, and Framer Motion.

## Run locally

1. Install Node.js 20 or newer.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`

## Customize content

Update the content in `lib/data.ts`:

- `profile`: name, title, intro, links
- `experiences`: timeline content
- `projects`: project cards
- `skillGroups`: skills section
- `resumeHighlights`: live resume preview

## Production

```bash
npm run build
npm run start
```

## Deploy

The easiest path is Vercel:

1. Push this folder to GitHub.
2. Import the repo into [Vercel](https://vercel.com/).
3. Keep the default Next.js settings.
4. Deploy.

For local verification before deploying:

```bash
npm install
npm run build
```

If the build passes locally, the Vercel deployment should be straightforward.
