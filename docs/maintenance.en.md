# Development, builds, and demo maintenance

[简体中文](./maintenance.md) · English · [Project home](../README.en.md)

## Local development

With Node.js and npm installed, run `npm start` and open <http://127.0.0.1:4371/en>.

Local previews share the Git-ignored `.local/favorites.json`. To import old browser favorites once per origin, run `node scripts/serve.mjs site 4386` with the old port and open Favorites in the original browser profile. The live site keeps using browser storage.

Use EN / ZH in the header to switch languages on the current page. The local server passes Chinese and English page URLs to the browser router. After adding a source or case, you can open or refresh its URL without restarting the server.

Local preview startup and builds generate an [XML sitemap](http://127.0.0.1:4371/sitemap.xml) with case sources, chapters, titles, summaries, and canonical URLs. If you edit the catalog while the preview is running, run `node scripts/build-sitemap.mjs` to refresh the XML index.

## Updating the READMEs and screenshots

Run this command from the repository root to check the source breakdown and case count in both READMEs. Compare the totals with All selected on the homepage and check the counts in the [source table](./sources.en.md). Use the version in `package.json`.

```sh
node --input-type=module -e '
  import { originalCollections as sources, collectionCases } from "./site/app/library.js";
  for (const type of ["参考项目", "参考网站", "书籍"]) {
    console.log(type, sources.filter(source => source.type === type).length);
  }
  console.log({ sources: sources.length, cases: sources.flatMap(collectionCases).length });
'
```

Run `npm run build` and `npm run preview` to capture the local build. The existing screenshots use a 1440 × 960 viewport with a device pixel ratio of 1.5. Save the 2160 × 1440 WebP files to the paths under `docs/images/` referenced by the READMEs.

- On the homepages (`/` and `/en`), select All. Wait for fonts, covers, and logos to load and check that every topic name is visible in full.
- On the periodic table pages (`/three-js/periodic-table` and `/en/three-js/periodic-table`), wait for all 118 cards to load, select Sphere, and capture the page after the animation settles.

## Project layout

- The [design guidelines](../design.en.md) use the shared YAML tokens in [design.md](../design.md). Run `npx @google/design.md lint design.md` to check the format. The current DTCG exporter includes colors, typography, radii and dimensions. Read component properties and responsive rules in the source document.
- `site/index.html` is the site entry point. `site/app/` contains routing, navigation, rendering, and shared styles.
- `site/cases/` organizes case data, interactions, and styles by source.
- `site/assets/` contains images and fonts. `site/demos/` contains bundled demos, and `site/licenses/` contains third-party licenses.
- `scripts/` contains site checks and build scripts for the site and its demos. `vendor-src/` contains source for separately bundled demos. See [Case sources](./sources.en.md) for source-specific rebuild commands. Magic UI and the shared React component demos use the shadcn/ui dependencies. From the repository root, run `npm ci --prefix vendor-src/shadcn-official-src --legacy-peer-deps`. Use `node vendor-src/magic-ui/build.mjs` for Magic UI or `node scripts/build-component-examples.mjs` for the Bencho, MicroKit UI, Beautiful UI, AnimateIcons, and mapcn component demos.

## Build and deployment

Run `npm run build` to check English copy, local links in the license index, local demo declarations, and the GSAP catalog. It also checks that each Transitions.dev demo renders local stage markup without an iframe or external source URL. The build generates the home page loading placeholder and XML sitemap and copies the publishable files to `dist/`. Then run `npm run preview` and open <http://127.0.0.1:4323/en> to preview the build.

Cloudflare Pages pulls GitHub's `main` branch, runs `npm run build`, and publishes `dist/`. Match the GitHub commit SHA to the Cloudflare Pages deployment record to confirm the live version. Source and case paths use Cloudflare Pages' default single-page app fallback and are handled by the root `index.html`.

After deployment, open and refresh source pages, case pages, and `/sitemap` directly. Verify that each address displays the corresponding content and that source and case links in `/sitemap.xml` use path-based URLs. A previous deployment may also return HTTP 200 through its single-page app fallback, so check the rendered content and XML links.

## Add a reference source

Describe the action a reader can take in the interface or the design outcome they can compare. Skip examples whose main purpose is to demonstrate an API call, compare parameter values or display debugging information, even when they use a menu or button.

Read the [UI Lab case curation skill](../.agents/skills/ui-lab-add/SKILL.md). Register the source in `originalCollections` in `site/app/library.js` with a unique ID, source link, introduction, and chapters. The `collections` export selects the catalog for the current language. Case IDs must be unique within the source. Use `criterion` to define a case-specific acceptance criterion for the prompt. Reuse a template from `site/app/scenes.js` or add a renderer when needed.

## Routing and case navigation

The homepage stores the selected topic in the `category` parameter, as in `/?category=interaction` and `/en?category=interaction`. See [library-home.js](../site/app/library-home.js) for the rules. The case count includes all cases from the matching sources. A source can belong to multiple topics. Check that switching languages, refreshing, and navigating back from a detail page preserve the selection. Selecting All removes the parameter.

The Keyboard shortcuts panel on the home page lists the available keys. Its labels live in `shortcuts` in `site/app/navigation.js`. Devices with a coarse primary pointer and no hover hide the “?” button. External keyboards can still use shortcuts. When changing case navigation shortcuts, also check the key handlers in `site/app/app.js`. Left and Right move between cases in the same collection. Up and Down also work in fullscreen. Check the boundary message at the first and last case, fullscreen persistence after navigation, and arrow key adjustment on a focused slider.

On desktop, chapter headings and case entries in the left-hand directory share the same light gray hover background. The current case uses that background with the same text color and weight as a regular entry.

- Source pages use `/source`, case pages use `/source/case`, and the site map uses `/sitemap`. Legacy fragment routes have been retired. The former `/beam` and `/orbs` paths still open Libraries.dev, and their case paths resolve by the original variant. Use the current `/libraries-dev` paths for new links.
- Generate internal links with `libraryHref()`. Use `libraryUrl()` for production links in the XML sitemap and case prompts.
- Collection pages and the site map share a chapter card layout. Each source has its own columns. Cards are added in chapter order to the current shortest column. The layout uses one column when space is limited.

## Update the UI Skills Playbook demos

The repository ships bundled demos and the MIT license. Local preview needs no extra dependencies. The Playbook cases are grouped into five topics. UI Lab renders the member profile popovers (`anchor-popovers-to-triggers`) in [member-popover.js](../site/cases/ui-skills/member-popover.js). Clicking an avatar opens both cards to compare their scaling origins. The other cases load the bundled upstream demos. To update the demos from a neighboring `ui-skills` checkout, install its dependencies and run `node scripts/build-playbook.mjs` in this repository. Before rebuilding, update the categories and prompt acceptance criteria in `site/cases/ui-skills/playbook-cases.js`. The build checks that the categories cover every upstream demo.

## Update the shadcn/ui demos

Rebuild the Attachment demo.

```sh
npm ci --prefix vendor-src/shadcn-attachment-src
node vendor-src/shadcn-attachment-src/build.mjs
```

The Attachment demo uses the official component and example. Its three photos are distributed under the Unsplash License. [Component registry](https://ui.shadcn.com/r/styles/base-rhea/attachment.json) · [Official example](https://github.com/shadcn-ui/ui/blob/main/apps/v4/examples/base/attachment-demo.tsx) · [Unsplash License](https://unsplash.com/license)

Rebuild the remaining 16 demos and their dependency licenses.

```sh
npm ci --prefix vendor-src/shadcn-official-src --legacy-peer-deps
node vendor-src/shadcn-official-src/build.mjs
```

Local preview and site builds use the bundled demos. Toast, Slider, Dropdown Menu, and Sidebar use examples and Base Nova registry components from the pinned upstream revision. [Official examples](https://github.com/shadcn-ui/ui/tree/main/apps/v4/examples/base) · [Interactive bar chart source](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/charts/chart-bar-interactive.tsx) · [Upstream 055aa6b](https://github.com/shadcn-ui/ui/tree/055aa6b7837b1808456a24beb4c97a677864aa82/apps/v4/examples/base) · [Bundled demos](../site/demos/shadcn-official-demo/)

## Update the Stageshow demos

The collection includes 35 official cases. The viewer shows playback controls when a stage has a playback script, including in reduced-motion mode. Static cases offer only the preview width selector. When changing a case between static and animated, check its [loading placeholder height](../site/cases/stageshow/preview-size.js). Rebuilding requires Node.js 20.19 or later. [Stageshow 299140f](https://github.com/benjitaylor/skills/tree/299140fafd08df55a9c234e610c3f64af3f45531/stageshow)

```sh
npm ci --prefix vendor-src/stageshow-src
npm run typecheck --prefix vendor-src/stageshow-src
npm run build --prefix vendor-src/stageshow-src
```

[Asset notices](../vendor-src/stageshow-src/NOTICE.md) · [Stageshow and dependency licenses](../site/licenses/stageshow-LICENSE.txt)

## Site languages

Unprefixed paths use Simplified Chinese. English pages use the `/en` prefix, as in `/en/refactoring-ui/feature`. The header's language link switches the current page between languages. Both versions share source and case IDs. Deep links are handled by the single-page app fallback.

English typography is configured by page language in `site/app/styles.css`. Body text and navigation use self-hosted Inter. Code in prompts uses Roboto Mono. Page titles use Saans Medium when it is installed on the visitor's device and fall back to Inter.

Maintain static site copy in `site/index.html` and `site/app/locale-shell.js`. `site/app/library-en.js` assembles English source, chapter, and case titles and merges case copy from `site/app/case-copy-*-en.js`. Follow the imports to edit an existing source. For example, `site/cases/three-js/cases.js` exports the English catalog as `sourceEn` and case copy as `copyEn`. Edit demo text in the corresponding demo module. Embedded Playbook demos use `lang=en` to show the original English copy. When adding or updating a case, provide descriptions, demo copy, and prompts in both languages. The build checks English case navigation, metadata, and prompts for remaining Chinese characters.

## Documentation languages

The default project documentation is in Simplified Chinese. English versions use the `.en.md` suffix. Update both versions together and link to the matching language when adding documentation links. The README home page screenshots for both languages live in `docs/images/`. When the home page counts or layout change, refresh the screenshots from `/` and `/en` in the local build preview.
