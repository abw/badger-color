# badger-color

Badger Color is a web app for designing color palettes.

You can use it here: https://badgerpower.com/badger-color/

## Design a Palette

Start by cloning one of the standard palettes or by creating a new one. The
home page has a guide to editing the color ranges.

Your palettes are saved in your web browser. Click on the download button to
save a copy of the palette data as a JSON file. You can upload it again later,
or in a different browser.

## Generate Stylesheets

Use [@abw/badger-palette](https://github.com/abw/badger-palette) to generate
stylesheets from the JSON file.

```bash
$ pnpm add -D @abw/badger-palette
$ pnpm badger-palette -p path/to/palette.json -o styles/color
```

This replaces the `badger-color-scss` command that was in earlier versions of
the `@abw/badger-color` package.

## Notes for Maintainers

Check out the repository and install the dependencies.

```bash
$ git clone https://github.com/abw/badger-color.git
$ cd badger-color
$ pnpm install
```

| Command | |
| --- | --- |
| `pnpm dev` | Run the development server |
| `pnpm test` | Run the tests |
| `pnpm test:watch` | Run the tests when a file changes |
| `pnpm test:ui` | Run the tests with the Vitest UI and coverage |
| `pnpm lint` | Check the source code |
| `pnpm typecheck` | Check the types |
| `pnpm build:docs` | Build the web site into `docs` |
| `pnpm preview` | Preview the built web site |

The standard palettes in `config/palette` are built from the files in
`config/source` by the scripts in `bin/import`.
