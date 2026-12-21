// mapcn c913ce40, src/registry/map.tsx. The pinned map context predates
// isGlobe, so the globe example passes its projection explicitly.
import { useEffect, useId, useMemo } from "react";
import type * as MapLibreGL from "maplibre-gl";
import type * as GeoJSON from "geojson";
import { useMap } from "./map";

type MapDotsPaint = NonNullable<MapLibreGL.FillLayerSpecification["paint"]>;

type MapDotsProps<
  P extends GeoJSON.GeoJsonProperties = GeoJSON.GeoJsonProperties,
> = {
  isGlobe?: boolean;
  /** Polygon features to fill with dots, e.g. world countries. Each dot keeps its feature's properties. */
  data: GeoJSON.FeatureCollection<GeoJSON.Geometry, P>;
  /** Optional unique identifier prefix for the source/layer. Auto-generated if not provided. */
  id?: string;
  /** Distance between dots in degrees, above 0. Lower is denser. (default: 3) */
  spacing?: number;
  /** Dot diameter relative to the spacing, from 0 to 1. (default: 0.6) */
  size?: number;
  /** MapLibre fill paint, merged on top of a theme-aware neutral `fill-color`. */
  paint?: MapDotsPaint;
  /** Optional MapLibre layer id to insert the dots before (z-order control). */
  beforeId?: string;
};

const DOT_COLORS = {
  flat: { light: "#b5b5b5", dark: "#363636" },
  globe: { light: "#b5b5b5", dark: "#4a4a4a" },
};

/**
 * Fills polygons with evenly spaced dots. Follows the parent `<Map>`: a flat
 * grid by default, or a sphere when its `projection` prop is a globe.
 */
export function MapDots<P extends GeoJSON.GeoJsonProperties>({
  data,
  id: propId,
  isGlobe = false,
  spacing = 3,
  size = 0.6,
  paint,
  beforeId,
}: MapDotsProps<P>) {
  const { map, isLoaded, resolvedTheme } = useMap();
  const autoId = useId();
  const id = propId ?? autoId;
  const sourceId = `dots-source-${id}`;
  const layerId = `dots-layer-${id}`;

  const dots = useMemo(
    () => buildDots(data, spacing, size, isGlobe),
    [data, spacing, size, isGlobe],
  );

  const mergedPaint = useMemo<MapDotsPaint>(
    () => ({
      "fill-color": DOT_COLORS[isGlobe ? "globe" : "flat"][resolvedTheme],
      ...paint,
    }),
    [isGlobe, resolvedTheme, paint],
  );

  // Add source and layer on mount.
  useEffect(() => {
    if (!isLoaded || !map) return;

    // Simplifying would turn small dots into diamonds.
    map.addSource(sourceId, { type: "geojson", data: dots, tolerance: 0 });
    map.addLayer(
      { id: layerId, type: "fill", source: sourceId, paint: mergedPaint },
      beforeId,
    );

    return () => {
      try {
        if (map.getLayer(layerId)) map.removeLayer(layerId);
        if (map.getSource(sourceId)) map.removeSource(sourceId);
      } catch {
        // style may be mid-reload
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, map]);

  // Sync dots when data, spacing, size or projection changes.
  useEffect(() => {
    if (!isLoaded || !map) return;
    const source = map.getSource(sourceId) as
      | MapLibreGL.GeoJSONSource
      | undefined;
    source?.setData(dots);
  }, [isLoaded, map, dots, sourceId]);

  // Sync paint when it changes.
  useEffect(() => {
    if (!isLoaded || !map || !map.getLayer(layerId)) return;
    for (const [key, value] of Object.entries(mergedPaint)) {
      map.setPaintProperty(layerId, key as keyof MapDotsPaint, value as never);
    }
  }, [isLoaded, map, layerId, mergedPaint]);

  return null;
}

function buildDots<P extends GeoJSON.GeoJsonProperties>(
  data: GeoJSON.FeatureCollection<GeoJSON.Geometry, P>,
  spacing: number,
  size: number,
  isGlobe: boolean,
): GeoJSON.FeatureCollection<GeoJSON.MultiPolygon, P> {
  return {
    type: "FeatureCollection",
    features: data.features.map(({ id, geometry, properties }) => {
      const rings =
        geometry?.type === "Polygon"
          ? geometry.coordinates
          : geometry?.type === "MultiPolygon"
            ? geometry.coordinates.flat()
            : [];

      return {
        type: "Feature",
        id,
        properties,
        geometry: {
          type: "MultiPolygon",
          coordinates: fillWithDots(rings, spacing, size, isGlobe),
        },
      };
    }),
  };
}

const RAD = Math.PI / 180;

// Dots are drawn as polygons because circle layers shrink near a globe's poles.
const DOT_SHAPE = Array.from({ length: 17 }, (_, i) => {
  const angle = ((i % 16) * Math.PI) / 8;
  return [Math.cos(angle), Math.sin(angle)];
});

// Walks a straight grid row by row, placing dots between the rings' borders.
function fillWithDots(
  rings: GeoJSON.Position[][],
  spacing: number,
  size: number,
  isGlobe: boolean,
) {
  if (spacing <= 0) return [];

  // Rows are even in degrees on a globe, in Mercator when flat.
  const toLat = (y: number) =>
    isGlobe ? y : (2 * Math.atan(Math.exp(y * RAD))) / RAD - 90;

  const dots: GeoJSON.Position[][][] = [];
  const radius = (size * spacing) / 2;
  // MapLibre smears fills past 85 degrees into the poles.
  const rows = Math.floor(((isGlobe ? 85 : 180) - radius) / spacing);
  for (let row = -rows; row <= rows; row++) {
    const y = row * spacing;
    const lat = toLat(y);
    const stretch = isGlobe ? 1 / Math.cos(lat * RAD) : 1;
    // On a globe, an odd number of dots keeps the row even across 180 degrees.
    const step = isGlobe
      ? 360 / (2 * Math.floor(180 / (spacing * stretch)) + 1)
      : spacing;

    // Each pair of crossings marks where the row enters and leaves a polygon.
    const crossings = getCrossings(lat, rings);
    for (let i = 0; i < crossings.length; i += 2) {
      const [enter, leave] = [crossings[i], crossings[i + 1]];
      for (let col = Math.ceil(enter / step); col * step < leave; col++) {
        dots.push([
          DOT_SHAPE.map(([dx, dy]) => [
            col * step + dx * radius * stretch,
            toLat(y + dy * radius),
          ]),
        ]);
      }
    }
  }
  return dots;
}

// Longitudes where a row crosses the rings, west to east.
function getCrossings(lat: number, rings: GeoJSON.Position[][]) {
  const crossings: number[] = [];
  for (const ring of rings) {
    for (let i = 1; i < ring.length; i++) {
      const a = ring[i - 1];
      const b = ring[i];
      if (a[1] > lat !== b[1] > lat) {
        crossings.push(a[0] + ((lat - a[1]) * (b[0] - a[0])) / (b[1] - a[1]));
      }
    }
  }
  return crossings.sort((a, b) => a - b);
}
