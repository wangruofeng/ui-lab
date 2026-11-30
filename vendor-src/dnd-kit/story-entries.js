// Original story renderers and their declared default arguments.
import * as draghandles from "./stories/react/Draggable/DragHandles/DragHandles.stories.tsx";
import * as dragoverlay from "./stories/react/Draggable/DragOverlay/DragOverlay.stories.tsx";
import * as popup from "./stories/react/Draggable/Popup.stories.tsx";
import * as modifiers from "./stories/react/Draggable/Modifiers/Modifiers.stories.tsx";
import * as vertical from "./stories/react/Sortable/Vertical/Vertical.stories.tsx";
import * as horizontal from "./stories/react/Sortable/Horizontal/Horizontal.stories.tsx";
import * as grid from "./stories/react/Sortable/Grid/Grid.stories.tsx";
import * as multiplelists from "./stories/react/Sortable/MultipleLists/MultipleLists.stories.tsx";
import * as sortable from "./stories/react/Sortable/Sortable.stories.tsx";
import * as csslayers from "./stories/react/Sortable/CSSLayers/CSSLayers.stories.tsx";
import * as virtualized from "./stories/react/Sortable/Virtualized/Virtualized.stories.tsx";
import * as transformed from "./stories/react/Sortable/Transformed/Transformed.stories.tsx";
import * as iframe from "./stories/react/Sortable/Iframe/Iframe.stories.tsx";
import * as table from "./stories/react/Sortable/Table/Table.stories.tsx";
import * as tree from "./stories/react/Sortable/Tree/Tree.stories.tsx";

export const stories = new Map([
  ["react-draggable-drag-handles--dual-activators", [draghandles.default, draghandles.DualActivators]],
  ["react-draggable-drag-overlay--drag-overlay", [dragoverlay.default, dragoverlay.DragOverlay]],
  ["react-draggable-popup--example", [popup.default, popup.Example]],
  ["react-draggable-modifiers--vertical-axis", [modifiers.default, modifiers.VerticalAxis]],
  ["react-draggable-modifiers--horizontal-axis", [modifiers.default, modifiers.HorizontalAxis]],
  ["react-draggable-modifiers--container-modifier", [modifiers.default, modifiers.ContainerModifier]],
  ["react-draggable-modifiers--window-modifier", [modifiers.default, modifiers.WindowModifier]],
  ["react-draggable-modifiers--snap-modifier-example", [modifiers.default, modifiers.SnapModifierExample]],
  ["react-sortable-vertical-list--restrict-axis", [vertical.default, vertical.RestrictAxis]],
  ["react-sortable-vertical-list--with-drag-handle", [vertical.default, vertical.WithDragHandle]],
  ["react-sortable-vertical-list--anchor-elements", [vertical.default, vertical.AnchorElements]],
  ["react-sortable-vertical-list--variable-heights", [vertical.default, vertical.VariableHeights]],
  ["react-sortable-vertical-list--dynamic-heights", [vertical.default, vertical.DynamicHeights]],
  ["react-sortable-vertical-list--disabled-items", [vertical.default, vertical.DisabledItems]],
  ["react-sortable-vertical-list--dynamic-feedback", [vertical.default, vertical.DynamicFeedback]],
  ["react-sortable-vertical-list--clone", [vertical.default, vertical.Clone]],
  ["react-sortable-vertical-list--custom-transition", [vertical.default, vertical.CustomTransition]],
  ["react-sortable-vertical-list--disabled-transition", [vertical.default, vertical.DisabledTransition]],
  ["react-sortable-vertical-list--debug", [vertical.default, vertical.Debug]],
  ["react-sortable-vertical-list--nested-scroll", [vertical.default, vertical.NestedScroll]],
  ["react-sortable-vertical-list--auto-scroll-custom-speed", [vertical.default, vertical.AutoScrollCustomSpeed]],
  ["react-sortable-vertical-list--auto-scroll-disabled", [vertical.default, vertical.AutoScrollDisabled]],
  ["react-sortable-horizontal-list--horizontal-axis", [horizontal.default, horizontal.HorizontalAxis]],
  ["react-sortable-horizontal-list--drag-handle", [horizontal.default, horizontal.DragHandle]],
  ["react-sortable-horizontal-list--variable-widths", [horizontal.default, horizontal.VariableWidths]],
  ["react-sortable-horizontal-list--right-to-left", [horizontal.default, horizontal.RightToLeft]],
  ["react-sortable-horizontal-list--clone", [horizontal.default, horizontal.Clone]],
  ["react-sortable-horizontal-list--debug", [horizontal.default, horizontal.Debug]],
  ["react-sortable-horizontal-list--nested-scroll", [horizontal.default, horizontal.NestedScroll]],
  ["react-sortable-grid--drag-handle", [grid.default, grid.DragHandle]],
  ["react-sortable-grid--variable-sizes", [grid.default, grid.VariableSizes]],
  ["react-sortable-grid--clone", [grid.default, grid.Clone]],
  ["react-sortable-grid--debug", [grid.default, grid.Debug]],
  ["react-sortable-multiple-lists--right-to-left", [multiplelists.default, multiplelists.RightToLeft]],
  ["react-sortable-multiple-lists--debug", [multiplelists.default, multiplelists.Debug]],
  ["react-sortable-multiple-lists--example", [multiplelists.default, multiplelists.Example]],
  ["react-sortable-multiple-lists--hero", [multiplelists.default, multiplelists.Hero]],
  ["react-sortable-multiple-lists--scrollable", [multiplelists.default, multiplelists.Scrollable]],
  ["react-sortable-multiple-lists--grid", [multiplelists.default, multiplelists.Grid]],
  ["react-sortable-multiple-lists--vertical-setup", [multiplelists.default, multiplelists.VerticalSetup]],
  ["react-sortable-multiple-lists--vertical-scrollable", [multiplelists.default, multiplelists.VerticalScrollable]],
  ["react-sortable--conditional-state", [sortable.default, sortable.ConditionalState]],
  ["react-sortable-css-layers--basic-setup", [csslayers.default, csslayers.BasicSetup]],
  ["react-sortable-virtualized--react-window", [virtualized.default, virtualized.ReactWindow]],
  ["react-sortable-virtualized--react-virtual", [virtualized.default, virtualized.ReactVirtual]],
  ["react-sortable-virtualized--react-tiny-virtual-list", [virtualized.default, virtualized.ReactTinyVirtualList]],
  ["react-sortable-transformed--without-overlay", [transformed.default, transformed.WithoutOverlay]],
  ["react-sortable-transformed--with-overlay", [transformed.default, transformed.WithOverlay]],
  ["react-sortable-iframe--iframe", [iframe.default, iframe.Iframe]],
  ["react-sortable-iframe--iframe-transformed", [iframe.default, iframe.IframeTransformed]],
  ["react-sortable-table--example", [table.default, table.Example]],
  ["react-sortable-table--tanstack-table", [table.default, table.TanstackTable]],
  ["react-sortable-tree--example", [tree.default, tree.Example]],
]);
