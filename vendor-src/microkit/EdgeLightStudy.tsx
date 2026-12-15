import { AuroraDownloadButton } from "./aurora-download-button/component";
import { LayeredGradientButton } from "./layered-gradient-button/component";
import { NeonInvertButton } from "./neon-invert-button/component";
import { GlowArrowButton } from "./glow-arrow-button/component";

export function EdgeLightStudy() {
  return (
    <div className="button-study">
      <div data-sample="aurora-download-button"><AuroraDownloadButton /></div>
      <div data-sample="layered-gradient-button"><LayeredGradientButton /></div>
      <div data-sample="neon-invert-button"><NeonInvertButton /></div>
      <div data-sample="glow-arrow-button"><GlowArrowButton /></div>
    </div>
  );
}
