import { create } from 'zustand';

type ScanState = {
  uri: string | null; // ou base64
  setUri: (v: string | null) => void;
};
export const useScanStore = create<ScanState>((set) => ({
  uri: null,
  setUri: (v) => set({ uri: v }),
}));
