"use client";

import type { FillLayerSpecification } from "maplibre-gl";
import { useEffect, useMemo, useState } from "react";

import { Map, useMap } from "./map";
import { MapDots } from "./map-dots";
import { useWorldData } from "./use-world-data";

export function DotMapExample() {
  const [highlight, setHighlight] = useState(false);
  const world = useWorldData();
  const land = useMemo(
    () =>
      world && {
        ...world,
        features: world.features.filter(
          (feature) => feature.properties.NAME_LONG !== "Antarctica",
        ),
      },
    [world],
  );

  return (
    <>
      <div className="h-[min(400px,60vw)] w-full">
        <Map
          blank
          className="mx-auto aspect-3/2 w-auto max-w-full"
          bounds={bounds}
          interactive={false}
        >
          <FitOnResize />
          {land && <MapDots data={land} paint={highlight ? highlightPaint : undefined} />}
        </Map>
      </div>
      <div className="dot-options" role="group" aria-label="Map style">
        <button aria-pressed={!highlight} onClick={() => setHighlight(false)}>Basic</button>
        <button aria-pressed={highlight} onClick={() => setHighlight(true)}>Highlight countries</button>
      </div>
    </>
  );
}

// Combine both flat examples. The local Natural Earth file retains NAME_LONG only.
const highlightPaint: FillLayerSpecification["paint"] = {
  "fill-color": [
    "match", ["get", "NAME_LONG"],
    ["United States", "Brazil", "India", "Australia", "United Kingdom", "France"],
    "#171717", "#b5b5b5",
  ],
};
const bounds: [[number, number], [number, number]] = [[-170, -57], [170, 84]];

function FitOnResize() {
  const { map } = useMap();
  useEffect(() => {
    if (!map) return;
    const fit = () => map.fitBounds(bounds, { duration: 0 });
    map.on("resize", fit);
    return () => { map.off("resize", fit); };
  }, [map]);
  return null;
}
