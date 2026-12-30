<div align="center">
  <h1><sup><img src="./site/assets/brand-mark.svg" alt="" width="32" height="32" align="middle"></sup>&nbsp; UI&nbsp;Lab</h1>
  <p><strong>A hands-on library of UI design cases.</strong></p>
  <p>2,661 cases · 57 sources (53 reference projects, 1 reference website, 3 books) · v1.2.0</p>
  <p>
    <a href="./README.md" lang="zh-CN">简体中文</a> · English
  </p>
  <p>
    <a href="https://ui-lab.wangruofeng007.com/en">Explore the library</a> ·
    <a href="https://ui-lab.wangruofeng007.com/sitemap.xml">XML sitemap</a>
  </p>
  <a href="https://ui-lab.wangruofeng007.com/en">
    <img src="./docs/images/ui-lab-home-en.webp" alt="UI Lab homepage with All selected above a grid of books, projects, and websites" width="1000">
  </a>
</div>

## Official Three.js example · Periodic table

Switch between the table, sphere, helix, and grid to see how the 118 element cards move into place. Drag to rotate the view.

<a href="https://ui-lab.wangruofeng007.com/en/three-js/periodic-table">
  <img src="./docs/images/periodic-table-en.webp" alt="Open the periodic table demo showing 118 element cards arranged in a sphere" width="1000">
</a>

[Try the periodic table in UI Lab](https://ui-lab.wangruofeng007.com/en/three-js/periodic-table) · [View the original Three.js example](https://threejs.org/examples/css3d_periodictable.html)

## Features

- **Browse by topic.** Choose a topic such as [Interaction](https://ui-lab.wangruofeng007.com/en?category=interaction) on the homepage. The counts below the title show how many sources match and how many cases they contain. Select All to clear the filter.
- **Search the library.** Press `⌘K` or `Ctrl+K` to find projects and cases with English or Chinese keywords such as “checkbox” or “对齐” (alignment).
- **Try the demo.** Open the [periodic table](https://ui-lab.wangruofeng007.com/en/three-js/periodic-table), switch from table to sphere, then drag to see the elements on the far side.
- **Copy a case prompt.** Each case with an on-site demo has a Prompt tab. Copy the Markdown into your agent to give it design guidance for your interface and criteria for checking the result.
- **Let your agent find and apply a case.** With `ui-lab-polish` installed, ask your agent: “When an upload fails, users struggle to find the retry button. Find a similar case in UI Lab, use it to improve our upload list, and link to the case.” [Skill setup](#install-the-skill-for-an-agent)
- **Save and share cases.** Save a case from its detail page and revisit it through Favorites in the header. Both languages share favorites. Local previews share them across browsers and ports. The live site uses browser storage. Use Share to share the canonical case link.
- **Switch languages.** Use the language link in the header to keep your current topic, collection, or case open in English or Simplified Chinese.

## Quick start

Open the [online case library](https://ui-lab.wangruofeng007.com/en), or run it locally with Node.js and npm.

```sh
git clone https://github.com/wangruofeng/ui-lab.git
cd ui-lab
npm start
```

Open [127.0.0.1:4371/en](http://127.0.0.1:4371/en). The local preview runs without installing npm dependencies. Once it starts, you can open the [sitemap](http://127.0.0.1:4371/en/sitemap) or the [poster redesign case](http://127.0.0.1:4371/en/non-designers-design-book/easy-design).

### Install the skill for an agent

Install `ui-lab-polish` globally to find UI Lab cases and improve interfaces from any project. Run the command below and select your agent. The Skills CLI requires Node.js 22.20 or later. [Installation documentation](https://github.com/vercel-labs/skills#install-a-skill)

```sh
npx skills add wangruofeng/ui-lab --skill ui-lab-polish -g
```

`ui-lab-add` ships with the UI Lab repository for curating cases within this project. Use the companion `ui-lab-case-health` skill to check rendering, interactions, and fullscreen behavior from a case’s detail page.

> Find a UI Lab case that could improve upload failure feedback.

## More documentation

- [Case sources and asset licenses](./docs/sources.en.md)
- [Interface design guidelines and tokens](./design.en.md)
- [Development, builds, and demo maintenance](./docs/maintenance.en.md)

Original code is available under the [MIT License](./LICENSE). See the [disclaimer](./DISCLAIMER.en.md) for third-party materials and how to submit feedback.
