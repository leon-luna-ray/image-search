# Placeholdr

## Description

A dashboard of placeholder content for filling blank CMS pages during development.

- **Lorem ipsum:** generate a heading, a sentence, or 1–20 paragraphs. **Copy** puts the text on your clipboard and generates fresh text for the next copy.
- **Images:** a grid of random photos from the Unsplash API. Hover over an image and click the download button to save it at the size you choose (640px, 1280px, 1920px, or original). Filter by orientation (horizontal, vertical, or square). **Shuffle** loads a new set.
- **Search:** search Unsplash for specific images when the random set doesn't fit.
- **Collapsible panels:** click a panel header to collapse or expand it. The state is remembered across reloads.

[🚀 https://image-search-rldev.netlify.app/](https://image-search-rldev.netlify.app/)

## Table of Contents

- [Setup](#setup)
- [Image](#image)
- [Technologies](#technologies)
- [Known-Bugs](#known-bugs)
- [Next-Steps](#next-steps)
- [License](#license)
- [Contact](#contact)
- [Links](#links)

## Setup

1. Create an app at [unsplash.com/developers](https://unsplash.com/developers) and copy its Access Key.
2. Copy `.env.example` to `.env` and set `VITE_APP_UNSPLASH_API_KEY` to the Access Key.
3. Install and run:

   ```sh
   yarn
   yarn dev
   ```

### Deploy (Cloudflare Workers)

Requires Node 22.19+ (`nvm use` reads `.nvmrc`). The Unsplash key is baked in at build time from `.env`.

```sh
npx wrangler login
yarn deploy
```

`yarn preview` builds and serves the Worker locally.

Unsplash apps in demo mode are limited to 50 requests per hour. Each shuffle, search, and download uses one request.

## Technologies

- React.js
- Vite.js
- JavaScript
- HTML
- CSS
- Semantic UI

## Image

![Image search screen with plants](./public/assets/img/image-search.png)

## Known-Bugs

None known.

## Next-Steps

- Copy lorem ipsum as HTML (`<p>` tags)
- Enlarge image on click

## License

This project is licensed under the [MIT](https://opensource.org/licenses/MIT) license.
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Contact

Author: Ray Luna

If you have any questions about the repo, open an issue or contact me directly at:

- E-Mail: leon.luna.ray@gmail.com
- GitHub: [leon-luna-ray](https://github.com/leon-luna-ray)

## Links

- [Deployed Project](https://image-search-rldev.netlify.app/)

- [Project Repository](https://github.com/leon-luna-ray/image-search)
