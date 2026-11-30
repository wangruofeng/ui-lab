import assert from "node:assert/strict";
import { transitionsCategories } from "../site/cases/transitions-dev/transitions-cases.js";
import { renderTransitionsDemo } from "../site/cases/transitions-dev/transitions-demo.js";

for (const { items } of transitionsCategories) {
  for (const item of items) {
    assert.equal(item.kind, "interactive", item.id);
    assert.equal(item.demo, "transitions", item.id);
    const markup = renderTransitionsDemo(item.variant);
    assert.match(markup, /class="td-stage"/, item.id);
    assert.doesNotMatch(markup, /<iframe\b|\bsrc=["'](?:https?:)?\/\//i, item.id);
  }
}
