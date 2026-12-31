# CLAUDE.md

Badger Color: a web app for designing colour palettes, at
https://badgerpower.com/badger-color/. See README.md. The user is Andy Wardley,
who writes all the `@abw/badger-*` packages.

This repository is public. Don't add anything private to it, including here.

## Commands

    pnpm install
    pnpm dev           # the app, with Vite
    pnpm build:docs    # build the app into docs/
    pnpm lint
    pnpm typecheck
    pnpm test          # one-off run; also test:watch and test:ui

To check a build without changing `docs/`:
`pnpm exec vite build --outDir ../tmp/docs-check`.

## Layout

- `website/` the app (React). `main.tsx` is the entry point.
  - `palettes/Context.tsx` all the state, combined from one module each for
    options, palettes, range, stops and curves in `palettes/state/`. Components
    get it from `usePalettes()`, or from `usePalette()` or `useRange()` where a
    palette or range is certain to exist.
  - `palette/` the page for one of the user's palettes, `range/` the range
    editor, `standard/` the read-only standard palettes.
  - `editor/` the hue, saturation and lightness graphs.
  - `site/` layout, sidebar, router and links (`URLS.ts`).
  - `ui/Controls/` the shared toolbar buttons and dialogues, which `palette/`,
    `range/` and `standard/` specialise. `upload/` does the same for uploads.
  - `pages/` one route per file, discovered by the router.
- `lib/types.ts` the palette, range, stop and curve types.
- `lib/utils/` code with no React in it: colour, bezier curves, names, storage.
  `parse.ts` checks palettes and ranges which come from outside the app.
- `lib/share/` the compact palette format used in shared links. `website/share/`
  opens them.
- `website/download/formats/` a module for each download format, discovered from
  the directory. The stylesheets come from `@abw/badger-palette/generate`.
- `lib/backup/` backs up and restores all the user's palettes in one file.
- `lib/import/` and `bin/import/` build the standard palettes in
  `config/palette/` from `config/source/`.
- `test/` tests, which mirror `lib/`.
- `docs/` is committed build output for the website. Never edit it by hand.
- `dist/`, `coverage/` and `tmp/` are ignored by git.

## Palette data

- A palette has `name`, `uri`, `comment`, `source` and `ranges` (keyed by URI).
- A range has `name`, `uri`, `stops`, `curves`, and optionally `aliases` and
  `greyscale`. `hue` is derived from stop 50 and used for sorting.
- Stops go from 0 (darkest) to 100 (lightest) in 5s. Each has `h`, `s`, `l`, a
  derived `hex`, and `locked` if it shouldn't be changed by the curves.
- A curve (one each for `h`, `s`, `l`) is a bezier: `min`, `max`, `minControl`
  and `maxControl`.
- Shared links (`#share=...` on the home page) hold a whole palette, compressed.
  Old links must keep working, so a change to the format in `lib/share/pack.ts`
  needs a new version number and support for the old one.
- Tailwind numbers run the other way: 50 is the lightest, 950 the darkest.
- Palettes are saved in the browser's `localStorage`, under
  `badger-color-palette-app`. Users have real work there, so any change to the
  format must still load the old data. If it can't be read, the original is
  copied to `badger-color-palette-app-backup`.

## Gotchas

- Contexts are built with `Model()` from `@abw/react-model`.
- A form's `onSubmit` must return a response, e.g. `{ ok: true }`, or Badger Form
  reports an error.
- Path aliases are in `aliases.js` and again in `tsconfig.json`.
- Imports within `lib/` are relative and end in `.ts`, so that Node can run the
  scripts in `bin/import/` without a build.
- `bin/import/tailwind.ts` writes the same data as `config/palette/tailwind.json`
  but in a different order, so running it makes a large diff.
- Sass is pinned, and the stylesheets use `@import`, to match Badger CSS.
- After upgrading Vite or React, restart the server and delete
  `node_modules/.vite` if the app fails to start.
- pnpm can reinstall `node_modules` and rewrite `pnpm-lock.yaml` before running
  a script. Check `git status` afterwards.
- On GitHub Pages, `404.html` redirects to the home page and loses the path, so
  only links to the site root work there.
- Badger CSS colour classes (`grey`, `red`) only select a range. Add a stop to
  see it, e.g. `grey fgc-50`.

## Related projects

Beside this one in `~/badger/`: `badger-palette` (generates stylesheets from a
palette file), `badger-css`, `badger-react-ui` (the components used here, and
the model for tooling and TypeScript config), `badger-form` and `badger-utils`.
A problem in one of them can be fixed there, but tell Andy first.

## Releases

- **Andy publishes. Never run `npm publish` or `pnpm publish`.**
- Push only when asked. Andy works directly on `master`.
- Commit the work, then "Version X.Y.Z" on its own, then the rebuilt `docs/` on
  its own as "Docs build".

## Working with Andy

- An experienced JavaScript and Perl developer, moving everything to TypeScript.
  Give short, direct answers, and say plainly if there's a better approach or a
  weakness in what was asked for.
- Uses pnpm, Vite and Vitest. ESM only; CommonJS doesn't matter.
- Put temporary files in the project's `tmp/`, not a system directory.
- Prefers modern CSS to SCSS for new things.

## Code style

- No semicolons, single quotes, 2-space indent, LF.
- British spelling in prose and comments ("colour", "enquiry"). Code, class names
  and the app's own text use `color`, to match CSS.
- **Architecture:** one responsibility per module. Shared behaviour in a base
  module, then a small module for each type. Adding a type should mean adding a
  file, not editing a `switch` or several lookup tables. Helpers go in a utils
  module.
- **Components:** small, one per file, grouped in a directory per feature with
  the entry in `index`. State goes in the component which owns the behaviour;
  rows and leaves take props.
- **Options:** pass an object with named properties, not positional arguments.
  Put each on its own line if there are more than a couple, with a comment
  beside any that aren't obvious.
- **JSX props:** one per line if there are more than two. Boolean props without
  a value go last.
- **JSX braces:** a space inside, e.g. `{ error && ... }` and `{ user => ... }`.
- **Ternaries:** condition, `?` and `:` on separate lines unless trivial.
- **Forms:** use Badger forms (`Form`, `Field`), not hand-rolled inputs.
- **Disabled controls:** show the user why, e.g. in a tooltip.
- **Scripts in `bin/`:** have a `-h` / `--help` option.
