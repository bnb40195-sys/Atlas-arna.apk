import React, { useMemo, useState } from 'react';
import { geoMercator, geoPath, geoGraticule10 } from 'd3-geo';
import { feature, merge } from 'topojson-client';
import type { Topology, GeometryCollection, Polygon, MultiPolygon } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { Globe2, MapPin } from 'lucide-react';
import { CivilizationRecord, UiLanguage } from '../types/atlas';
import { UI_STRINGS } from '../data/i18n';
import { CIVILIZATION_BORDERS } from '../data/civilizationBorders';

interface CivilizationExtentMapProps {
  civilization: CivilizationRecord;
  uiLang: UiLanguage;
  onFocusPoint: (nameAr: string, nameEn: string, lat: number, lng: number) => void;
  onOpenFullMap: () => void;
}

export const CivilizationExtentMap: React.FC<CivilizationExtentMapProps> = ({
  civilization,
  uiLang,
  onFocusPoint,
  onOpenFullMap,
}) => {
  const t = UI_STRINGS[uiLang];
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const width = 560;
  const height = 285;

  const { landPaths, mergedRegionD, borderPolygonsD, graticuleD, capitalXY, territoryPoints } =
    useMemo(() => {
      const topo = worldAtlas as unknown as Topology<{
        countries: GeometryCollection<{ name?: string }>;
      }>;
      const fc = feature(topo, topo.objects.countries);

      const borderMeta = CIVILIZATION_BORDERS[civilization.id];
      const borderCountryIsos = civilization.borderCountryIsos || borderMeta?.borderCountryIsos || [];
      const borderRings = civilization.borderRings || borderMeta?.borderRings || [];

      const pts: [number, number][] = [[civilization.lng, civilization.lat]];
      for (const ter of civilization.territories) {
        pts.push([ter.lng, ter.lat]);
      }
      for (const ring of borderRings) {
        for (const pt of ring) {
          pts.push(pt);
        }
      }

      const lngs = pts.map((p) => p[0]);
      const lats = pts.map((p) => p[1]);
      const minLng = Math.min(...lngs);
      const maxLng = Math.max(...lngs);
      const minLat = Math.min(...lats);
      const maxLat = Math.max(...lats);
      const lngSpan = maxLng - minLng;
      const latSpan = maxLat - minLat;

      const isGlobal = lngSpan > 150 || civilization.id === 'emp-british';

      const proj = geoMercator();
      if (isGlobal) {
        proj.scale(84).translate([width / 2, height / 2 + 24]);
      } else {
        const padLng = Math.max(8, lngSpan * 0.24);
        const padLat = Math.max(6, latSpan * 0.28);
        const boxFeature: GeoJSON.Feature<GeoJSON.MultiPoint> = {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'MultiPoint',
            coordinates: [
              [Math.max(-175, minLng - padLng), Math.max(-60, minLat - padLat)],
              [Math.min(175, maxLng + padLng), Math.min(72, maxLat + padLat)],
            ],
          },
        };
        proj.fitExtent(
          [
            [22, 18],
            [width - 22, height - 18],
          ],
          boxFeature
        );
        if (proj.scale() > 650) {
          proj.scale(650).center([civilization.lng, civilization.lat]).translate([width / 2, height / 2]);
        }
      }

      const pathGen = geoPath().projection(proj);
      const filteredFeatures = fc.features.filter((f) => String(f.id) !== '010');

      const paths = filteredFeatures.map((f, idx) => ({
        key: `${String(f.id ?? idx)}-${idx}`,
        d: pathGen(f) || '',
      }));

      // Dissolve constituent modern territory borders cleanly
      let mergedD = '';
      if (borderCountryIsos.length > 0) {
        const isoSet = new Set(borderCountryIsos.map((id) => id.padStart(3, '0')));
        const geoms = topo.objects.countries.geometries.filter(
          (g): g is Polygon<{ name?: string }> | MultiPolygon<{ name?: string }> => {
            if (g.type !== 'Polygon' && g.type !== 'MultiPolygon') return false;
            const gid = String(g.id ?? '').padStart(3, '0');
            return isoSet.has(gid) || (gid === '376' && isoSet.has('275'));
          }
        );
        if (geoms.length > 0) {
          const dissolved = merge(topo, geoms);
          mergedD = pathGen(dissolved) || '';
        }
      }

      // Render exact historical border rings
      const ringsD = borderRings
        .map((ring) => {
          const poly: GeoJSON.Feature<GeoJSON.Polygon> = {
            type: 'Feature',
            properties: {},
            geometry: {
              type: 'Polygon',
              coordinates: [ring],
            },
          };
          return pathGen(poly) || '';
        })
        .filter(Boolean);

      const cap = proj([civilization.lng, civilization.lat]) || [width / 2, height / 2];
      const ters = civilization.territories.map((ter, idx) => {
        const xy = proj([ter.lng, ter.lat]) || cap;
        return { ...ter, idx, x: xy[0], y: xy[1] };
      });

      return {
        landPaths: paths,
        mergedRegionD: mergedD,
        borderPolygonsD: ringsD,
        graticuleD: pathGen(geoGraticule10()) || '',
        capitalXY: cap as [number, number],
        territoryPoints: ters,
      };
    }, [civilization]);

  return (
    <section
      className="rounded-2xl border overflow-hidden"
      style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
    >
      <div
        className="px-4 py-2.5 border-b flex items-center justify-between gap-2 text-xs font-bold"
        style={{
          backgroundColor: 'var(--ui-surface-2)',
          borderColor: 'var(--ui-border)',
          color: 'var(--ui-accent)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Globe2 className="w-4 h-4 shrink-0" />
          <span className="truncate">{t.civilizations.extentMapTitle}</span>
        </div>
        <button
          type="button"
          onClick={onOpenFullMap}
          className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border shrink-0 transition-opacity hover:opacity-85"
          style={{
            backgroundColor: 'var(--ui-surface)',
            borderColor: 'var(--ui-border)',
            color: 'var(--ui-accent)',
          }}
        >
          <MapPin className="w-3 h-3 inline me-1" />
          <span>{t.search.showOnMap}</span>
        </button>
      </div>

      <div className="relative bg-[#0d1524]">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto block">
          <rect width={width} height={height} fill="#0d1524" />
          <path d={graticuleD} fill="none" stroke="#18243a" strokeWidth={0.6} />

          {/* World land mass */}
          <g>
            {landPaths.map((p) => (
              <path
                key={p.key}
                d={p.d}
                fill="#1e293b"
                stroke="#334155"
                strokeWidth={0.55}
              />
            ))}
          </g>

          {/* Dissolved Country Territory Realm */}
          {mergedRegionD && (
            <path
              d={mergedRegionD}
              fill="#14b8a6"
              fillOpacity={0.14}
              stroke="#2dd4bf"
              strokeWidth={1.1}
              strokeOpacity={0.65}
            />
          )}

          {/* Explicit Historical Border Polygons */}
          <g>
            {borderPolygonsD.map((d, idx) => (
              <g key={`border-${idx}`}>
                <path
                  d={d}
                  fill="#f59e0b"
                  fillOpacity={0.22}
                  stroke="#fbbf24"
                  strokeWidth={2.2}
                  strokeLinejoin="round"
                />
                <path
                  d={d}
                  fill="none"
                  stroke="#fef3c7"
                  strokeWidth={0.9}
                  strokeDasharray="4 3"
                  strokeOpacity={0.85}
                />
              </g>
            ))}
          </g>

          {/* Capital Marker (Diamond) */}
          <g transform={`translate(${capitalXY[0]}, ${capitalXY[1]})`}>
            <polygon points="0,-6 6,0 0,6 -6,0" fill="#f59e0b" stroke="#ffffff" strokeWidth={1.5} />
          </g>

          {/* Key Historical Cities / Frontier Centers */}
          {territoryPoints.map((tp) => {
            const active = activeIdx === tp.idx;
            const label = uiLang === 'ar' ? tp.nameAr : tp.nameEn;
            return (
              <g
                key={`pin-${tp.idx}`}
                transform={`translate(${tp.x}, ${tp.y})`}
                className="cursor-pointer"
                onClick={() => {
                  setActiveIdx(tp.idx);
                  onFocusPoint(tp.nameAr, tp.nameEn, tp.lat, tp.lng);
                }}
                onMouseEnter={() => setActiveIdx(tp.idx)}
              >
                <circle
                  r={active ? 5 : 3.5}
                  fill="#2dd4bf"
                  stroke="#020617"
                  strokeWidth={1.2}
                />
                <text
                  y={-7}
                  textAnchor="middle"
                  fontSize={8.5}
                  fontWeight={600}
                  fill="#f8fafc"
                  stroke="#0d1524"
                  strokeWidth={2.5}
                  paintOrder="stroke"
                >
                  {label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="px-3.5 py-2 border-t flex flex-wrap items-center justify-between gap-2 text-[11px] bg-[#0b1120] border-white/10 text-slate-300">
          <span className="flex items-center gap-3">
            <span>
              <span className="inline-block w-2 h-2 rotate-45 bg-amber-400 me-1.5" />
              {t.civilizations.capital}: {uiLang === 'ar' ? civilization.capitalAr : civilization.capitalEn}
            </span>
            <span className="inline-flex items-center gap-1.5 text-amber-300">
              <span className="inline-block w-3 h-2 rounded-xs bg-amber-500/35 border border-amber-400" />
              <span>{t.civilizations.bordersLegend}</span>
            </span>
          </span>
        </div>
      </div>
    </section>
  );
};
