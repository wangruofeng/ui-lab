# UI Lab interface design

The YAML at the top of the [Simplified Chinese design specification](./design.md) contains the shared token names and values. Use it for both languages.

## Color and type

Use `page` for the page background, `surface` for menus and dialogs, and `stage-fill` for chapter cards, comparison panels and prompts. Use `ink` for titles and body text, `muted` for descriptions and counts, and `brand-soft` behind the current directory entry. Keep the keyboard focus outline distinct from the inset border on a pressed demo button. Individual demos retain their source colors, typography and motion.

Chinese pages use the body font stack with PingFang SC and Microsoft YaHei for Chinese characters. English pages use `english-sans`; English case titles prefer a locally installed Saans Medium. Use `english-mono` for inline code in English prompts. Scale the case title with the viewport and allow generous line spacing for its introduction.

## Layout

- Align the header, content and footer using the shared page width and gutters. On desktop, the directory sits to the left of the case. In the mobile directory dialog, keep the title and close button in place while the list scrolls.
- Align the visible card or canvas with the left edge of the Demo / Prompt tab group and the right edge of the Fullscreen button. The detail page supplies these outer gutters, including for embedded demos. Keep any padding inside the card.
- In fullscreen, put the compact title and description immediately above the demo. Place independent actions such as Replay at its upper right. Keep Exit fullscreen in the top toolbar. Center the demo, allow actions to wrap, and let the panel scroll when needed. The toolbar and panel must reserve the same horizontal space for scrollbars and safe areas.
- Show paired comparison panels side by side on wide screens and in reading order on narrow screens. For a single stage with switchable states, keep the switch near the stage.

## Surfaces and controls

- Use a native radio group for homepage topics. Underline the selected topic and keep the keyboard focus ring separate. On narrow screens, shorten labels and wrap them as needed so each topic remains directly accessible. Update the source and case counts below the title without shifting the first row of cards.
- Use the case card radius for chapter cards, shared demo frames and prompt panels. Use pale gray fills for inline panels and translucent gray shadows for floating menus and dialogs. Modal dialogs also use a backdrop.
- Use borderless pill buttons for standalone playback, replay and copy actions. If a button demonstrates the interaction itself, keep it inside the demo. Static cases can offer a device width switch; show transport controls only for playable content.
- Draw line icons with the shared stroke width and inherit their text color. Wrap native selects in `select-control` in both the host and embedded demos so arrow sizing and spacing match. Preserve native keyboard operation and visible focus.
- Use native range inputs for playback progress and parameters. Reuse the shared rail and round thumb sizes. For direct manipulation of waveforms or ratings, place a transparent input over the target. Allow native controls in forced colors mode.
- Highlight Markdown in the Prompt panel and copy the original text with its formatting and line breaks.
