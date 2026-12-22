# Image Gallery

[![Tests](https://github.com/Shaariff53/React-Image-Gallery/actions/workflows/test.yml/badge.svg)](https://github.com/Shaariff53/React-Image-Gallery/actions/workflows/test.yml)

A responsive image gallery with category filters and a full-screen lightbox that works by mouse or keyboard. Built with React and TypeScript.

![Screenshot](docs/screenshot.png)

## Features

- Responsive grid with hover details and lazy-loaded images
- Filters for nature, city, animals and people
- Lightbox with previous/next navigation inside the active filter
- Keyboard support: `Enter` or `Space` opens an image, `←` and `→` navigate, `Esc` closes

## Tech stack

React 18, TypeScript, Vite, Tailwind CSS, Vitest and Testing Library. GitHub Actions runs lint, tests and a production build on every push.

## Getting started

Requires Node.js 18 or later.

```bash
git clone https://github.com/Shaariff53/React-Image-Gallery.git
cd React-Image-Gallery
npm ci
npm run dev
```

Open <http://localhost:8080>.

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build in `dist/` |
| `npm test` | Component tests |
| `npm run lint` | ESLint |

## Adding images

1. Put the file in `src/assets/gallery/`.
2. Import it in `src/pages/Index.tsx` and add an entry to the `images` array:

```ts
{ id: 9, src: nature3, title: 'Title', category: 'nature', description: 'Short caption' }
```

For a new category, also add a filter button with a matching `data-category`.

## Project structure

```text
src/
├── pages/Index.tsx       # Gallery data, filtering and lightbox
├── index.css             # Gallery and lightbox styles
├── assets/gallery/       # Images
├── components/ui/        # shadcn/ui primitives
└── test/gallery.test.tsx # Component tests
```

The gallery renders its grid and lightbox through direct DOM updates inside a single React effect. Moving that logic into React state and components is the main planned refactor.

## License

[MIT](LICENSE)
