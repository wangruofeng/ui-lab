// Initialize each standalone template with its published Studio defaults.
window.__timelines = {};
window.__hyperframes = {
  getVariables() {
    const schema = JSON.parse(document.documentElement.dataset.compositionVariables || "[]");
    return Object.fromEntries(schema.map(field => [field.id, field.default]));
  },
};
