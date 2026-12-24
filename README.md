# Placeholdr

[![Deploy](https://github.com/leon-luna-ray/placeholdr/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/leon-luna-ray/placeholdr/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A dashboard of placeholder content for filling blank CMS pages during development.

[🚀 https://placeholdr.rayluna.dev/](https://placeholdr.rayluna.dev/)

![Placeholdr dashboard](./public/assets/img/placeholdr-img.png)

## Features

- **Lorem ipsum:** generate a heading, a sentence, or 1–20 paragraphs. **Copy** puts the text on your clipboard and generates fresh text for the next copy.
- **Images:** a grid of random Unsplash photos. Filter by orientation, or **Shuffle** for a new set.
- **Search:** find specific images when the random set doesn't fit.
- **Downloads:** hover over an image to save it at 640px, 1280px, 1920px, or original size.
- **Collapsible panels:** click a panel header to collapse or expand it. The state is remembered across reloads.

## Setup

You need [pnpm](https://pnpm.io/installation) and the Node version in `.nvmrc`.

1. Create an app at [unsplash.com/developers](https://unsplash.com/developers) and copy its Access Key.
2. Copy `.env.example` to `.env` and set `UNSPLASH_ACCESS_KEY` to the Access Key.
3. Install and run:

   ```sh
   pnpm install
   pnpm dev
   ```

## Technologies

- React
- Vite
- Cloudflare Workers
- GitHub Actions

## License

This project is licensed under the [MIT](https://opensource.org/licenses/MIT) license.

## Links

- Live site: [https://placeholdr.rayluna.dev/](https://placeholdr.rayluna.dev/)
- Backup: [https://placeholdr.leon-luna-ray.workers.dev/](https://placeholdr.leon-luna-ray.workers.dev/)
- Repo: [https://github.com/leon-luna-ray/placeholdr](https://github.com/leon-luna-ray/placeholdr)
- Portfolio: [https://www.rayluna.dev/](https://www.rayluna.dev/)

## Contact

Author: Ray Luna

- E-Mail: leon.luna.ray@gmail.com
- GitHub: [leon-luna-ray](https://github.com/leon-luna-ray)
