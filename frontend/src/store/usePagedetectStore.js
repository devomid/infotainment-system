import { create } from "zustand";


const usePageDetectStore = create((set) => ({
    pageIs: null, //home, media, library, player, nav, climate
    setPageIs: (v) => set({ pageIs: v })
}));

export default usePageDetectStore
