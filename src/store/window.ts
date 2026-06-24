import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "@constants";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

type OpenWindow = (windowKey: string | number, data?: unknown) => void;
type CloseWindow = (windowKey: string | number) => void;
type FocusWindow = (windowKey: string | number) => void;

interface WindowState {
  windows: typeof WINDOW_CONFIG;
  nextZIndex: number;
  openWindow: OpenWindow;
  closeWindow: CloseWindow;
  focusWindow: FocusWindow;
}

const useWindowStore = create(
  immer<WindowState>((set) => ({
    windows: WINDOW_CONFIG,
    nextZIndex: INITIAL_Z_INDEX + 1,

    openWindow: (windowKey: string | number, data = null) =>
      set((state) => {
        const win = state.windows[windowKey];
        win.isOpen = true;
        win.zIndex = state.nextZIndex;
        win.data = data ?? win.data;
        state.nextZIndex += 1;
      }),

    closeWindow: (windowKey: string | number) =>
      set((state) => {
        const win = state.windows[windowKey];
        if (!win) return;
        win.isOpen = false;
        win.zIndex = INITIAL_Z_INDEX;
        win.data = null;
      }),

    focusWindow: (windowKey: string | number) =>
      set((state) => {
        const win = state.windows[windowKey];
        win.zIndex = state.nextZIndex++;
      }),
  })),
);

export default useWindowStore;
