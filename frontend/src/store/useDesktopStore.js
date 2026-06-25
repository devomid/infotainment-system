import { create } from "zustand";
import { persist } from "zustand/middleware";

const useDesktopStore = create(
    persist(
        (set) => ({
            // ONLY IDS ORDER IS STORED
            order: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],

            setOrder: (order) => set({ order }),
        }),
        {
            name: "desktop-order",
        }
    )
);

export default useDesktopStore;