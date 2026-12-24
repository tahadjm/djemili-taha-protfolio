# Taha Djemili, portfolio

Personal site built with TanStack Start, React, TypeScript, Tailwind CSS, Motion and Lenis.

## Develop

Use pnpm to install or add packages. Mixing in `bun add` breaks the dev server. Bun is still needed
to run the build script.

```sh
pnpm install
pnpm dev
pnpm typecheck && pnpm lint
pnpm build
```

## Where things live

- `src/data/`: projects, experience, skills and contact links. Edit these to change content.
- `src/lib/site.ts`: the public address. Canonical links, the sitemap and robots.txt all use it.
- `src/lib/seo.ts`: page metadata and structured data.
- `design/portrait.png`: the original portrait. The cutout, avatar, icons and share image are made from it.
- `public/images/taha-djemili-cutout*.webp`: the hero portrait (transparent background, 640 and 1120px wide).
- `public/images/<project>/`: project artwork, 1600x1100, each with an 800px copy ending in `-800.webp`.
- `page.webp` and `phone-*.webp` in the same folders: screens shown inside the laptop and phones.
- `public/resume.pdf`: the CV behind every "Download CV" link.

`pnpm build` regenerates `sitemap.xml` and `robots.txt`.

## Contact form

Messages are sent with Resend. Set these on the server:

```sh
RESEND_API_KEY=your_resend_api_key
# Optional
RESEND_TO_EMAIL=your_inbox@example.com
RESEND_FROM_EMAIL=Portfolio Lead <onboarding@resend.dev>
```

This project is connected to [Lovable](https://lovable.dev): pushes to the connected branch sync there.
