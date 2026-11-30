# Development and releases

## Development

1. Create a branch from `main`, make changes, and open a pull request.
2. Use a Conventional Commit title for the pull request, for example:
   - `feat: hide Shorts shelf` for a minor release.
   - `fix: restore settings` for a patch release.
   - `feat!: change settings storage` for a major release.
3. Wait for the `Test and prepare release` checks to pass, then merge the PR.

## Browser builds

Run `pnpm build` to type-check the project and build all targets:

- Firefox: `dist/firefox/`
- Chrome: `dist/chrome/`
- Safari WebExtensions source: `dist/safari/`

Individual targets can be built with `pnpm build:firefox`,
`pnpm build:chrome`, or `pnpm build:safari`.

The Safari output is not a signed Safari app. Convert it with
`safari-web-extension-converter` and build/sign the generated Xcode project on
macOS.

Pull requests run lint, component tests, Firefox validation, and E2E selectors.
After a push to `main`, CI rebuilds and packages the browser ZIPs without
repeating those checks; CodeQL still scans both pull requests and `main`.

## Releases

After changes are merged to `main`, Release Please opens or updates a release
PR when the Conventional Commit titles require a version bump. Merge that PR to
create the GitHub Release. It includes separate Firefox, Chrome, and Safari ZIP
files built from the released commit.

To publish on addons.mozilla.org, submit the Firefox ZIP through the Firefox
Add-ons developer dashboard. Safari conversion, signing, and publication are
manual.
