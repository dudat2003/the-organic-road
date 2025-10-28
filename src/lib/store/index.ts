import { AuthSlice, createAuthSlice } from "@/lib/store/slice/auth";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

type StoreState = AuthSlice; // & OtherSlices

export const useStore = create<StoreState>()(
  devtools(
    persist(
      (...a) => ({
        ...createAuthSlice(...a),
      }),
      {
        name: "app-storage",
      }
    )
  )
);
