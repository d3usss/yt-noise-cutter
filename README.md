# YT Noise Cutter

## Description

It's simple browser extension for YouTube page.
Allow users to turn off features that might make you distracted and more addicted form Youtube.

Your settings of YouTube added threw this extension are saved in local storage of the browser so event if you refresh the page the settings will stay.

You can easy turn on and turn off features by clicking on switch component.

## Tests

Run component tests:

```sh
pnpm test
```

Run live selector checks against YouTube:

```sh
pnpm test:e2e:install
pnpm test:e2e
```

The E2E checks visit public YouTube pages and verify each selector independently. They require an internet connection and can fail if YouTube changes its page structure or blocks automated browsers.

GitHub Actions runs these selector checks every 12 hours and retries each failed test once. If a test still fails on its retry, the workflow fails; to receive an email only for these final failures, enable failed-workflow notifications in your GitHub notification settings and make sure you are watching the repository.

The CodeQL workflow scans JavaScript and TypeScript on pull requests and pushes to `main`, and runs a scheduled scan weekly.

The release workflow runs lint, then format check on pull requests and pushes to `main`. After those pass, component tests (one job for the full suite), pull request title validation, and E2E selector tests (one job per selector) start in parallel. Build and Firefox validation with `web-ext lint` start only after all three checks pass. After a successful build on `main`, Release Please opens or updates a release PR. Merge that PR to create the version tag and GitHub Release automatically; the tested ZIP is attached to the release.

For CI checks to run on Release Please-created PRs, add a fine-grained personal access token with repository contents, pull requests, and issues access as the `RELEASE_PLEASE_TOKEN` Actions secret. Without this secret, Release Please falls back to `GITHUB_TOKEN`; enable “Allow GitHub Actions to create and approve pull requests” in repository Actions settings, and note that GitHub does not trigger follow-up workflows for PRs created with `GITHUB_TOKEN`.

See [documents/releasing.md](./documents/releasing.md) for the development and release workflow, including commit title conventions.

## Features of Youtube you can now turn off with this plugin.

1. Shorts link.
2. Shorts for main page.
3. Right bar with new video to watch on single video page.
4. All comments section or only user comments with possibility to add your comment.

## Notes

YouTube may change its page structure and break selectors. The scheduled selector checks help detect these changes, but the extension may need updates when YouTube changes.
