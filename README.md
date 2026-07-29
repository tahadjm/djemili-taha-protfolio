# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Environment variables

To enable contact lead delivery with Resend, add these to your `.env`:

```sh
RESEND_API_KEY=your_resend_api_key
# Optional (default: djemili.contact@gmail.com)
RESEND_TO_EMAIL=your_inbox@example.com
# Optional (default: Portfolio Lead <onboarding@resend.dev>)
RESEND_FROM_EMAIL=Portfolio Lead <onboarding@resend.dev>
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
