// Mapa animado em linha (estilo do canal): países em cinza, destaque em branco/vermelho,
// contorno que se desenha, pinos pulsando e arco animado entre dois pontos.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { geoMercator, geoPath, GeoPermissibleObjects } from 'd3-geo';
import { feature } from 'topojson-client';
import mundo from 'world-atlas/countries-50m.json';
import { FONTE, VERMELHO } from './base';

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
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 40%, #161616 0%, #050505 70%, #000 100%)', opacity: entra }}>
      <svg width={width} height={height} style={{ transform: `scale(${zoom})`, transformOrigin: '50% 40%' }}>
        {paises.map((f) => {
          const d = caminho(f) ?? '';
          const dest = destaques.find((x) => x.id === f.id);
          if (!dest) return <path key={f.id} d={d} fill="#1d1d1d" stroke="#3a3a3a" strokeWidth={1.2} />;
          const p = interpolate(frame, [dest.inicio ?? 2, (dest.inicio ?? 2) + 26], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
          const cor = dest.cor === 'vermelho' ? VERMELHO : '#ffffff';
          return (
            <g key={f.id}>
              <path d={d} fill={dest.cor === 'vermelho' ? `rgba(229,57,53,${0.35 * p})` : `rgba(255,255,255,${0.12 * p})`} stroke="none" />
              <path d={d} fill="none" stroke={cor} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} style={{ filter: `drop-shadow(0 0 12px ${cor})` }} />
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
                <path d={`M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}`} fill="none" stroke={VERMELHO} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} style={{ filter: `drop-shadow(0 0 10px ${VERMELHO})` }} />
              );
            })()
          : null}
        {pinos.map((pn, i) => {
          const [x, y] = proj([pn.lon, pn.lat])!;
          const ini = pn.inicio ?? 10;
          const s = interpolate(frame, [ini, ini + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
          const pulso = ((frame - ini) % 30) / 30;
          const cor = pn.vermelho ? VERMELHO : '#fff';
          return (
            <g key={i} opacity={s > 0 ? 1 : 0}>
              <circle cx={x} cy={y} r={14 + pulso * 40} fill="none" stroke={cor} strokeWidth={3} opacity={(1 - pulso) * s} />
              <circle cx={x} cy={y} r={12 * s} fill={cor} style={{ filter: `drop-shadow(0 0 10px ${cor})` }} />
              <text x={x + 26} y={y + 12} fill="#fff" fontFamily={FONTE} fontWeight={800} fontSize={38} letterSpacing={3} opacity={s} style={{ textTransform: 'uppercase', paintOrder: 'stroke', stroke: '#000', strokeWidth: 6 }}>
                {pn.nome}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
