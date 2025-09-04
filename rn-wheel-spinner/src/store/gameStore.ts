import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Player = { id: string; name: string };
export type OptionItem = { id: string; label: string; color?: string };

export type PlayersSnapshot = { id: string; name: string; players: Player[]; createdAt: number };
export type OptionsSnapshot = { id: string; name: string; options: OptionItem[]; createdAt: number };

export type Assignment = { playerId: string; optionId: string; optionLabel: string };

type GameState = {
  // selección activa para la partida actual
  players: Player[];
  options: OptionItem[];
  // historial persistido
  playersHistory: PlayersSnapshot[];
  listsHistory: OptionsSnapshot[];

  // resultados de la partida actual
  assignments: Assignment[]; // se va llenando al girar y al final se muestra
  currentPlayerIndex: number;

  // acciones
  setPlayers: (list: Player[]) => void;
  setOptions: (list: OptionItem[]) => void;

  savePlayersSnapshot: (name: string) => void;
  loadPlayersSnapshot: (id: string) => void;

  saveListSnapshot: (name: string) => void;
  loadListSnapshot: (id: string) => void;

  resetGameRuntime: () => void;
  assignToCurrentPlayer: (option: OptionItem) => void;
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      players: [],
      options: [],
      playersHistory: [],
      listsHistory: [],
      assignments: [],
      currentPlayerIndex: 0,

      setPlayers: (list) => set({ players: list }),
      setOptions: (list) => set({ options: list }),

      savePlayersSnapshot: (name) => {
        const snap: PlayersSnapshot = {
          id: Math.random().toString(36).slice(2),
          name: name || `Jugadores ${new Date().toLocaleString()}`,
          players: get().players,
          createdAt: Date.now(),
        };
        set({ playersHistory: [snap, ...get().playersHistory] });
      },
      loadPlayersSnapshot: (id) => {
        const found = get().playersHistory.find((s) => s.id === id);
        if (found) set({ players: found.players });
      },

      saveListSnapshot: (name) => {
        const snap: OptionsSnapshot = {
          id: Math.random().toString(36).slice(2),
          name: name || `Lista ${new Date().toLocaleString()}`,
          options: get().options,
          createdAt: Date.now(),
        };
        set({ listsHistory: [snap, ...get().listsHistory] });
      },
      loadListSnapshot: (id) => {
        const found = get().listsHistory.find((s) => s.id === id);
        if (found) set({ options: found.options });
      },

      resetGameRuntime: () => set({ assignments: [], currentPlayerIndex: 0 }),

      assignToCurrentPlayer: (option) => {
        const { players, currentPlayerIndex, assignments } = get();
        if (players.length === 0) return;
        const player = players[currentPlayerIndex % players.length];
        const newAssign: Assignment = {
          playerId: player.id,
          optionId: option.id,
          optionLabel: option.label,
        };
        set({
          assignments: [...assignments, newAssign],
          currentPlayerIndex: (currentPlayerIndex + 1) % players.length,
        });
      },
    }),
    {
      name: 'wheel-spinner-game',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        playersHistory: s.playersHistory,
        listsHistory: s.listsHistory,
      }), // persistimos solo historiales
    }
  )
);
