import { create } from "zustand";

export type StudioFocus = "idle" | "ansr" | "desk" | "bespoke";

type FocusState = {
  focus: StudioFocus;
  setFocus: (focus: StudioFocus) => void;
};

export const useFocus = create<FocusState>((set) => ({
  focus: "idle",
  setFocus: (focus) => set({ focus }),
}));
