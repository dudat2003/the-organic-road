import { StoreState } from "@/lib/store/types";
import { StateCreator } from "zustand";

export interface AuthSlice extends StoreState {
  isAuthenticated: boolean;
  // add more properties here
}

export const createAuthSlice: StateCreator<AuthSlice> = (set) => ({
  isInitialized: false,
  isLoading: false,
  error: null,
  isAuthenticated: false,
});
