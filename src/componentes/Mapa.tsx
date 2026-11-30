// Mapa animado em linha (estilo do canal): países em cinza, destaque em branco/vermelho,
// contorno que se desenha, pinos pulsando e arco animado entre dois pontos.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { geoMercator, geoPath, GeoPermissibleObjects } from 'd3-geo';
import { feature } from 'topojson-client';
import mundo from 'world-atlas/countries-50m.json';
import { FONTE } from './base';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

// ids ISO numéricos
export const PAIS = { afeganistao: '004', catar: '634', russia: '643', paquistao: '586', ira: '364' } as const;

type Pino = { lon: number; lat: number; nome: string; inicio?: number; vermelho?: boolean };

const paises = (() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fc = feature(mundo as any, (mundo as any).objects.countries) as unknown as { features: (GeoPermissibleObjects & { id: string })[] };
  return fc.features;
})();

export const Mapa: React.FC<{
  /** [[lonMin, latMin], [lonMax, latMax]] da área visível */
  area: [[number, number], [number, number]];
  destaques?: { id: string; cor?: 'branco' | 'vermelho'; inicio?: number }[];
  pinos?: Pino[];
  arco?: { de: [number, number]; para: [number, number]; inicio?: number; fim?: number };
  zoomPara?: number;
}> = ({ area, destaques = [], pinos = [], arco, zoomPara = 1.08 }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const proj = useMemo(() => {
    const caixa = { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [area[0], area[1]] }, properties: {} } as unknown as GeoPermissibleObjects;
    return geoMercator().fitExtent([[width * 0.1, height * 0.08], [width * 0.9, height * 0.72]], caixa);
  }, [area, width, height]);
  const caminho = useMemo(() => geoPath(proj), [proj]);
  const zoom = interpolate(frame, [0, durationInFrames], [1, zoomPara]);
  const entra = interpolate(frame, [0, 8], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: '#000', opacity: entra }}>
      <svg width={width} height={height} style={{ transform: `scale(${zoom})`, transformOrigin: '50% 40%' }}>
        {paises.map((f) => {
          const d = caminho(f) ?? '';
          const dest = destaques.find((x) => x.id === f.id);
          if (!dest) return <path key={f.id} d={d} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth={1} />;
          const p = interpolate(frame, [dest.inicio ?? 2, (dest.inicio ?? 2) + 26], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
          // destaque "vermelho" (ênfase) = preenchimento branco suave; o normal = só contorno
          const enf = dest.cor === 'vermelho';
          return (
            <g key={f.id}>
              <path d={d} fill={`rgba(255,255,255,${(enf ? 0.22 : 0.05) * p})`} stroke="none" />
              <path d={d} fill="none" stroke="#fff" strokeWidth={1.6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
            </g>
          );
        })}
        {arco
          ? (() => {
              const a = proj(arco.de)!;
              const b = proj(arco.para)!;
              const mx = (a[0] + b[0]) / 2;
              const my = Math.min(a[1], b[1]) - Math.abs(b[0] - a[0]) * 0.35;
              const p = interpolate(frame, [arco.inicio ?? 6, arco.fim ?? 34], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
              return (
                <path d={`M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}`} fill="none" stroke="#fff" strokeWidth={1.6} strokeDasharray="6 8" pathLength={undefined} style={{ clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }} />
              );
            })()
          : null}
        {pinos.map((pn, i) => {
          const [x, y] = proj([pn.lon, pn.lat])!;
          const ini = pn.inicio ?? 10;
          const s = interpolate(frame, [ini, ini + 14], [0, 1], { ...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1) });
          const pulso = ((frame - ini) % 30) / 30;
          return (
            <g key={i} opacity={s > 0 ? 1 : 0}>
              <circle cx={x} cy={y} r={8 + pulso * 26} fill="none" stroke="#fff" strokeWidth={1} opacity={(1 - pulso) * s * 0.8} />
              <circle cx={x} cy={y} r={5 * s} fill="#fff" />
              <line x1={x + 10} y1={y} x2={x + 10 + 40 * s} y2={y} stroke="#fff" strokeWidth={1} />
              <text x={x + 60} y={y + 9} fill="#fff" fontFamily={FONTE} fontWeight={400} fontSize={26} letterSpacing={6} opacity={s} style={{ textTransform: 'uppercase' }}>
                {pn.nome}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
