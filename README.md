# Taha Djemili, portfolio

Personal site built with TanStack Start, React, TypeScript, Tailwind CSS, Motion and Lenis.

## Develop

```sh
bun install
bun run dev
bun run typecheck && bun run lint
bun run build
```

## Where things live

- `src/data/`: projects, experience, skills and contact links. Edit these to change content.
- `src/lib/site.ts`: the public address. Canonical links, the sitemap and robots.txt all use it.
- `src/lib/seo.ts`: page metadata and structured data.
- `public/images/portrait-cutout*.webp`: the hero portrait (transparent background, 640, 1000 and 1423px wide).
- `public/images/<project>/`: project artwork, 1600x1100, each with an 800px copy ending in `-800.webp`.
- `public/resume.pdf`: the CV behind every "Download CV" link.

`bun run build` regenerates `sitemap.xml` and `robots.txt`.

## Contact form

Messages are sent with Resend. Set these on the server:

```sh
RESEND_API_KEY=your_resend_api_key
# Optional
RESEND_TO_EMAIL=your_inbox@example.com
RESEND_FROM_EMAIL=Portfolio Lead <onboarding@resend.dev>
```

This project is connected to [Lovable](https://lovable.dev): pushes to the connected branch sync there.
