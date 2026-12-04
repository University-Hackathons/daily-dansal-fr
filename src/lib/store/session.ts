import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Role } from "@/lib/navigation";

/**
 * Demo session for the frontend-only login / register screens.
 * There is no backend (CLAUDE.md rule 1): signing in just remembers who you
 * said you are on this device. Passwords are validated and then dropped,
 * never stored. Workspaces stay open without signing in, so reviewers can
 * always follow the demo.
 */
export interface DemoAccount {
  /** Only set when registering; login doesn't know a name. */
  name?: string;
  phone: string;
  role: Role;
}

export interface SessionState {
  account: DemoAccount | null;
  signIn: (account: DemoAccount) => void;
  signOut: () => void;
}

export const SESSION_STORAGE_KEY = "dd-demo-session";

export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      account: null,
      signIn: (account) => set({ account }),
      signOut: () => set({ account: null }),
    }),
    {
      name: SESSION_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ account }) => ({ account }),
      // Rehydrated after mount (PreferencesSync) to avoid hydration mismatches.
      skipHydration: true,
    },
  ),
);
