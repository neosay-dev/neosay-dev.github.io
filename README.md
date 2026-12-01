# neosay-dev

Personal portfolio at https://neosay-dev.github.io.

Three public projects: VoidGram, Horizon iOS, Quay Store. Russian and English. Original SVG icons and project diagrams, self-hosted Manrope, responsive layout and reduced-motion support. No runtime dependencies, analytics or external API requests.

## Edit

- `build.py`: page content, icons and diagrams. Run `python build.py` after editing it.
- `dist/style.css`: layout and typography.
- `dist/app.js`: language preference, reveal/hover motion, keyboard and dialog easter eggs.
- `dist/assets`: fonts and SVG assets.

Preview: `python -m http.server 4318 --directory dist`.

Push to `main` to publish the `dist` folder with GitHub Actions. Project schematics are original illustrations, not app screenshots. Project descriptions are based on their public GitHub repositories; upstream attribution is retained for Horizon.

Manrope is distributed under the SIL Open Font License; see `dist/assets/OFL.txt`.

## Easter eggs

Click the dot after neosay, use the footer `/* ? */` button, or type `codex` / `claude` outside a text field. The terminal is fictional; it makes no model/API calls. Native dialog focus management, Escape, touch access and reduced-motion support are included.
