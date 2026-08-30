import { create } from "zustand";


const useSplitDetect = create((set) => ({
    rightSplit: null, //home, media, library, player, nav
    setRightSplit: (v) => set({ rightSplit: v }),

    leftSplit: null, //home, media, library, player, nav
    setLeftSplit: (v) => set({ leftSplit: v }),

}));

export default useSplitDetect
