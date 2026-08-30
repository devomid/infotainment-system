import { create } from 'zustand';

const useUIStore = create((set) => ({
    quickControlOpen: false,
    setQuickControlOpen: (v) => set({ quickControlOpen: v }),

    quickControlBtnShow: true,
    setQuickControlBtnShow: (v) => set({ quickControlBtnShow: v }),

    isSplitScreen: false,
    setIsSplitScreen: (v) => set({ isSplitScreen: v }),
}));

export default useUIStore;