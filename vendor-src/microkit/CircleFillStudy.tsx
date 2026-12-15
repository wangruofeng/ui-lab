import { CircleSurfaceButton } from "./circle-surface-button/component";
import { InsetCircleButton } from "./inset-circle-button/component";
import { OrangeCircleFillButton } from "./orange-circle-fill-button/component";
import { YellowFillPreviewButton } from "./yellow-fill-preview-button/component";
import { NextDotFillButton } from "./next-dot-fill-button/component";

export function CircleFillStudy() {
  return (
    <div className="button-study">
      <div data-sample="circle-surface-button"><CircleSurfaceButton /></div>
      <div data-sample="inset-circle-button"><InsetCircleButton /></div>
      <div data-sample="orange-circle-fill-button"><OrangeCircleFillButton /></div>
      <div data-sample="yellow-fill-preview-button"><YellowFillPreviewButton /></div>
      <div data-sample="next-dot-fill-button"><NextDotFillButton /></div>
    </div>
  );
}
