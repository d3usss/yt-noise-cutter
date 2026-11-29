# Development and release workflow

## Changes

1. Create a branch from `main`, for example `feat/hide-shorts-shelf` or `fix/settings-on-refresh`.
2. Make changes and open a pull request targeting `main`.
3. Use a Conventional Commit pull request title. CI validates this title; individual commits in the branch do not need to follow the convention. When merging with squash, GitHub uses the PR title as the single commit message that Release Please reads:
   - `feat: hide Shorts shelf` adds a feature and requests a minor version bump.
   - `fix: restore settings after refresh` fixes a bug and requests a patch bump.
   - `feat!: change settings storage` requests a major bump for a breaking change.
   - For breaking changes without `!`, add a `BREAKING CHANGE: ...` footer.
4. Wait for the `Test and prepare release` workflow to pass, then merge the pull request into `main`.

Commitlint checks the pull request title in the `Test and prepare release` workflow. The rules come from `@commitlint/config-conventional`; the project configuration is in `commitlint.config.js`. For example:

```text
feat: hide Shorts shelf
fix(settings): restore values after refresh
docs: explain release workflow
```

Commits such as `docs: ...`, `test: ...`, and `chore: ...` normally do not trigger a release by themselves. Release Please evaluates the resulting commits on `main` since the previous release tag.

## Publishing a release

1. After changes land on `main`, GitHub Actions runs tests and builds the extension. The build is checked with `web-ext lint` and packaged as a ZIP.
2. If the commits require a release, Release Please creates or updates a release pull request with the version and changelog changes. Review this pull request and merge it when ready.
3. The merge to `main` triggers the workflow again. Release Please creates the version tag and GitHub Release, and the workflow attaches the ZIP built from that commit.
4. To publish on addons.mozilla.org, download the ZIP from the GitHub Release and submit it through the Firefox Add-ons developer dashboard. Mozilla signing and publication are not automated by this repository.

The initial release is pinned to `1.0.0`. After the `v1.0.0` tag exists, version bumps are determined by Conventional Commits. The version is tracked in `.release-please-manifest.json`; Release Please also updates `package.json` and `public/manifest.json`.

## GitHub setup

In **Settings → General → Pull Requests**, enable **Allow squash merging** and disable merge commits and rebase merging if squash should be the only strategy. Set the squash commit message default to **Pull request title**. Repository merge-strategy settings cannot be enforced by files in this repository, so configure them in GitHub settings.

Add a fine-grained personal access token as the repository Actions secret `RELEASE_PLEASE_TOKEN`, with repository contents, pull requests, and issues access. This allows GitHub Actions to create release pull requests and ensures their CI workflows run. If using the default `GITHUB_TOKEN` fallback instead, enable “Allow GitHub Actions to create and approve pull requests” in repository Actions settings; GitHub will not trigger follow-up workflows for PRs created with that token.
