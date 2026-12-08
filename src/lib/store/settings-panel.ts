import { create } from "zustand";

/** Open state of the global settings panel (not persisted). */
export const useSettingsPanel = create<{ open: boolean; setOpen: (open: boolean) => void }>()(
  (set) => ({ open: false, setOpen: (open) => set({ open }) }),
);
