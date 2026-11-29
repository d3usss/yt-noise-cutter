# yt-noise-cutter (beta version)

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

## Features of Youtube you can now turn off with this plugin.

1. Shorts link.
2. Shorts for main page.
3. Right bar with new video to watch on single video page.
4. All comments section or only user comments with possibility to add your comment.

## Warnings.

**Note:** It's steel a beta version and it's need more tests with more precise selectors to properly tun off and on features of YouTube.

**Note:** I am aware that Youtube developers might make change change to the code and because of that it can break the feature of this plugin but I will try to make it up to date and patch after Youtube changes because I am also using this plugin for my own.
