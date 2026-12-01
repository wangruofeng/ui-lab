import { useRef } from "react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { DownloadIcon, type DownloadIconHandle } from "./DownloadIcon";
import { Delete02Icon, type Delete02IconHandle } from "./Delete02Icon";

export default function Buttons() {
  const download = useRef<DownloadIconHandle>(null);
  const remove = useRef<Delete02IconHandle>(null);
  return <>
    <section className="example">
      <button className="download" onMouseEnter={() => download.current?.startAnimation()}
        onMouseLeave={() => download.current?.stopAnimation()}
        onFocus={() => download.current?.startAnimation()} onBlur={() => download.current?.stopAnimation()}>
        <DownloadIcon ref={download} size={16} />Download
      </button>
    </section>
    <section className="example">
      <Tooltip.Provider delayDuration={0}>
        <Tooltip.Root>
          <Tooltip.Trigger asChild>
            <button className="delete" aria-label="Delete" onMouseEnter={() => remove.current?.startAnimation()}
              onMouseLeave={() => remove.current?.stopAnimation()}
              onFocus={() => remove.current?.startAnimation()} onBlur={() => remove.current?.stopAnimation()}>
              <Delete02Icon ref={remove} size={16} />
            </button>
          </Tooltip.Trigger>
          <Tooltip.Portal><Tooltip.Content className="tooltip" sideOffset={4}>
            Delete<Tooltip.Arrow />
          </Tooltip.Content></Tooltip.Portal>
        </Tooltip.Root>
      </Tooltip.Provider>
    </section>
  </>;
}
