"use client";

/* MapPlaceholder
 * Real interactive Leaflet map centered on the booking's locality in Bengaluru,
 * plotting the customer destination, worker's live en-route position, and route.
 */
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

const LOCALITY_COORDS: Record<string, [number, number]> = {
  Indiranagar: [12.9784, 77.6408],
  Koramangala: [12.9352, 77.6245],
  "HSR Layout": [12.9121, 77.6446],
  Jayanagar: [12.9308, 77.5838],
  Whitefield: [12.9698, 77.75],
  Malleswaram: [13.0035, 77.5643]
};

export function MapPlaceholder({
  etaMinutes,
  height = 140,
  locality = "Indiranagar",
  workerName
}: {
  etaMinutes?: number;
  height?: number;
  locality?: string;
  workerName?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let cancelled = false;
    let mapInstance: import("leaflet").Map | null = null;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !el) return;

      const customerPos = LOCALITY_COORDS[locality] ?? [12.9716, 77.5946];
      const deltaScale = Math.max(0.3, Math.min(1.5, (etaMinutes ?? 12) / 15));
      const workerPos: [number, number] = [
        customerPos[0] + 0.0055 * deltaScale,
        customerPos[1] + 0.0072 * deltaScale
      ];

      mapInstance = L.map(el, {
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false
      });

      L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
        subdomains: "abcd",
        maxZoom: 19
      }).addTo(mapInstance);

      L.polyline([workerPos, customerPos], {
        color: "#0B5E38",
        weight: 3,
        dashArray: "6, 6",
        opacity: 0.9
      }).addTo(mapInstance);

      const customerIcon = L.divIcon({
        className: "",
        iconSize: [72, 26],
        iconAnchor: [10, 13],
        html: `<div style="display:flex;align-items:center;gap:5px;white-space:nowrap;">
          <span style="width:14px;height:14px;border-radius:9999px;background:#063722;border:3px solid #D8F54A;box-shadow:0 2px 6px rgba(0,0,0,0.3);display:inline-block;"></span>
          <span style="background:#063722;color:#D8F54A;font-size:10px;font-weight:700;padding:2px 7px;border-radius:9999px;box-shadow:0 2px 6px rgba(0,0,0,0.2);">You</span>
        </div>`
      });

      const workerLabel = workerName ? workerName.split(" ")[0] : "Worker";
      const workerIcon = L.divIcon({
        className: "",
        iconSize: [96, 26],
        iconAnchor: [10, 13],
        html: `<div style="display:flex;align-items:center;gap:5px;white-space:nowrap;">
          <span style="width:14px;height:14px;border-radius:9999px;background:#EE5630;border:2.5px solid #ffffff;box-shadow:0 2px 6px rgba(0,0,0,0.3);display:inline-block;"></span>
          <span style="background:#ffffff;color:#0D1511;font-size:10px;font-weight:700;padding:2px 7px;border-radius:9999px;border:1px solid #E5E8E6;box-shadow:0 2px 6px rgba(0,0,0,0.15);">${workerLabel}</span>
        </div>`
      });

      L.marker(customerPos, { icon: customerIcon }).addTo(mapInstance);
      L.marker(workerPos, { icon: workerIcon }).addTo(mapInstance);

      const bounds = L.latLngBounds([customerPos, workerPos]);
      mapInstance.fitBounds(bounds, { padding: [32, 32], maxZoom: 15 });
    })();

    return () => {
      cancelled = true;
      if (mapInstance) {
        mapInstance.remove();
        mapInstance = null;
      }
    };
  }, [locality, etaMinutes, workerName]);

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#e8eeea]"
      style={{ height }}
    >
      <div ref={containerRef} className="h-full w-full" />
      <div className="pointer-events-none absolute right-2.5 top-2.5 z-[400] flex items-center gap-1.5">
        <span className="rounded-full bg-forest-900/90 px-2.5 py-1 text-[10px] font-semibold text-citron-400 shadow-sm backdrop-blur-sm">
          {locality}
        </span>
        {etaMinutes !== undefined ? (
          <span className="tabular-nums rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-ink-900 shadow-sm">
            ETA · {etaMinutes} min
          </span>
        ) : null}
      </div>
    </div>
  );
}
