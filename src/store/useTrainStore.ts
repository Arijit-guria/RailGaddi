import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TrainSearchResult } from '../types';

interface TrainStore {
  recentSearches: TrainSearchResult[];
  favorites: string[];
  activeTrainNumber: string | null;
  mapStyle: 'light' | 'dark' | 'satellite';
  followTrain: boolean;
  addRecentSearch: (train: TrainSearchResult) => void;
  toggleFavorite: (trainNumber: string) => void;
  setActiveTrain: (trainNumber: string | null) => void;
  setMapStyle: (style: 'light' | 'dark' | 'satellite') => void;
  setFollowTrain: (follow: boolean) => void;
}

export const useTrainStore = create<TrainStore>()(
  persist(
    (set) => ({
      recentSearches: [
        {
          number: "12301",
          name: "Howrah Rajdhani Express",
          origin: "Howrah Jn",
          destination: "New Delhi",
          runsOn: ["Daily"]
        },
        {
          number: "12951",
          name: "Mumbai Tejas Rajdhani",
          origin: "Mumbai Central",
          destination: "New Delhi",
          runsOn: ["Daily"]
        }
      ],
      favorites: ["12301"],
      activeTrainNumber: null,
      mapStyle: 'light',
      followTrain: true,

      addRecentSearch: (train) =>
        set((state) => {
          const filtered = state.recentSearches.filter((t) => t.number !== train.number);
          return { recentSearches: [train, ...filtered].slice(0, 5) };
        }),

      toggleFavorite: (trainNumber) =>
        set((state) => ({
          favorites: state.favorites.includes(trainNumber)
            ? state.favorites.filter((id) => id !== trainNumber)
            : [...state.favorites, trainNumber],
        })),

      setActiveTrain: (trainNumber) => set({ activeTrainNumber: trainNumber }),
      setMapStyle: (mapStyle) => set({ mapStyle }),
      setFollowTrain: (followTrain) => set({ followTrain }),
    }),
    {
      name: 'railgaadi-storage',
    }
  )
);
