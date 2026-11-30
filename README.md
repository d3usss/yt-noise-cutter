# YT Noise Cutter

Browser extension that helps reduce distractions on YouTube. Settings are saved
in the browser and restored when you revisit YouTube.

## Features

- Hide the Shorts link and Shorts feed.
- Hide the video page sidebar.
- Hide all comments or only user comments.

## Development

```sh
pnpm install
pnpm build
pnpm test
```

`pnpm build` creates browser builds in `dist/firefox/`, `dist/chrome/`, and
`dist/safari/`. Safari packaging requires additional steps on macOS.

See [documents/releasing.md](./documents/releasing.md) for browser build and
release instructions.
