<div align="center">
  <h1><sup><img src="./site/assets/brand-mark.svg" alt="" width="32" height="32" align="middle"></sup>&nbsp; UI&nbsp;Lab</h1>
  <p><strong>A hands-on library of UI design cases.</strong></p>
  <p>1,122 cases · 40 sources · v1.2.0</p>
  <p>
    <a href="./README.md" lang="zh-CN">简体中文</a> · English
  </p>
  <p>
    <a href="https://ui-lab.wangruofeng007.com/en">Explore the library</a> ·
    <a href="https://ui-lab.wangruofeng007.com/sitemap.xml">XML sitemap</a>
  </p>
  <a href="https://ui-lab.wangruofeng007.com/en">
    <img src="./docs/images/ui-lab-home-en.webp" alt="UI Lab English homepage showing case collections from books and reference projects" width="1000">
  </a>
</div>

## Official Three.js example · Periodic table

Switch between the table, sphere, helix, and grid to see how the 118 element cards move into place. Drag to rotate the view.

<a href="https://ui-lab.wangruofeng007.com/en/three-js/periodic-table">
  <img src="./docs/images/periodic-table-en.webp" alt="Open the periodic table demo showing 118 element cards arranged in a sphere" width="1000">
</a>

[Try the periodic table in UI Lab](https://ui-lab.wangruofeng007.com/en/three-js/periodic-table) · [View the original Three.js example](https://threejs.org/examples/css3d_periodictable.html)

## Features

- **Browse and search.** Browse a book or reference project by chapter, or press `⌘K` or `Ctrl+K` to search the library with English or Chinese keywords such as “checkbox” or “对齐” (alignment).
- **Try the demos.** Switch between the two versions of the [event poster](https://ui-lab.wangruofeng007.com/en/non-designers-design-book/easy-design) and see how quickly you can find the event time and sign-up details. In the [checkbox demo](https://ui-lab.wangruofeng007.com/en/transitions-dev/checkbox-check), select “Notify me” to watch the check mark take shape.
- **Copy a case prompt.** Each case with an on-site demo has a Prompt tab. Copy the Markdown into your agent to give it design guidance for your interface and criteria for checking the result.
- **Let your agent find and apply a case.** With `ui-lab-polish` installed, ask your agent: “When an upload fails, users struggle to find the retry button. Find a similar case in UI Lab, use it to improve our upload list, and link to the case.” [Skill setup](#install-the-skill-for-an-agent)
- **Save and share cases.** Save a case from its detail page and revisit it through Favorites in the header. Both languages share the same favorites in this browser. Use Share to share the canonical case link.
- **Switch languages.** Use the language link in the header to keep reading the same case or browsing the same collection in English or Simplified Chinese.

## Quick start

Open the [online case library](https://ui-lab.wangruofeng007.com/en), or run it locally with Node.js and npm.

```sh
git clone https://github.com/wangruofeng/ui-lab.git
cd ui-lab
npm start
```

Open [127.0.0.1:4322/en](http://127.0.0.1:4322/en). The local preview runs without installing npm dependencies. Once it starts, you can open the [sitemap](http://127.0.0.1:4322/en/sitemap) or the [poster redesign case](http://127.0.0.1:4322/en/non-designers-design-book/easy-design).

### Install the skill for an agent

Run the following command in the target project. Select the skill for finding existing cases and improving interfaces, then choose your agent. The Skills CLI requires Node.js 22.20 or later. [Installation documentation](https://github.com/vercel-labs/skills#install-a-skill)

```sh
npx skills add wangruofeng/ui-lab
```

The command installs the skill in the current project by default. Add `-g` to use it across projects, or copy the entire [UI improvement skill](./.agents/skills/ui-lab-polish/) directory to your agent's skills directory.

> Find a UI Lab case that could improve upload failure feedback.

## More documentation

- [Case sources and asset licenses](./docs/sources.en.md)
- [Interface design guidelines and tokens](./design.en.md)
- [Development, builds, and demo maintenance](./docs/maintenance.en.md)

Original code is available under the [MIT License](./LICENSE). See the [disclaimer](./DISCLAIMER.en.md) for third-party materials and how to submit feedback.
