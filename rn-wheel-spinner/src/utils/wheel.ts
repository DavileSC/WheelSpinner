import type { WheelOption } from '../types';


// Paleta básica; puedes personalizarla
const COLORS = [
'#f87171', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#f472b6',
'#fb7185', '#22c55e', '#38bdf8', '#eab308', '#ef4444', '#10b981',
];


export function colorForIndex(i: number) {
return COLORS[i % COLORS.length];
}


export function normalizeOptions(options: WheelOption[]): WheelOption[] {
return options.map((o, i) => ({ ...o, color: o.color ?? colorForIndex(i) }));
}


export function indexByAngle(angle: number, count: number) {
// angle en radianes desde 0 en el eje X positivo, creciendo antihorario
// Partimos de que el marcador está en la parte superior (–90º)
const slice = (2 * Math.PI) / Math.max(1, count);
const adjusted = (angle + Math.PI / 2) % (2 * Math.PI);
const i = Math.floor(((2 * Math.PI - adjusted) % (2 * Math.PI)) / slice);
return i;
}

export function targetRotationForIndex(targetIndex: number, total: number, turns = 6) {
  const slice = (2 * Math.PI) / total;
  return turns * 2 * Math.PI - (targetIndex + 0.5) * slice; // radianes
}
