import { create } from 'zustand';
import { WheelOption } from '../types';


const defaultOptions: WheelOption[] = [
{ id: '1', label: 'Opción A' },
{ id: '2', label: 'Opción B' },
{ id: '3', label: 'Opción C' },
{ id: '4', label: 'Opción D' },
{ id: '5', label: 'Opción E' },
{ id: '6', label: 'Opción F' },
];


export type OptionsState = {
options: WheelOption[];
history: WheelOption[]; // resultados anteriores
addOption: (label: string) => void;
removeOption: (id: string) => void;
reset: () => void;
takeOption: (opt: WheelOption) => void; // mueve a history y saca de options
};


export const useOptionsStore = create<OptionsState>((set) => ({
options: defaultOptions,
history: [],
addOption: (label) =>
set((s) => ({
options: [
...s.options,
{ id: Math.random().toString(36).slice(2), label },
],
})),
removeOption: (id) =>
set((s) => ({
options: s.options.filter((o) => o.id !== id),
})),
reset: () => set({ options: defaultOptions, history: [] }),
takeOption: (opt) =>
set((s) => ({
options: s.options.filter((o) => o.id !== opt.id),
history: [opt, ...s.history],
})),
}));