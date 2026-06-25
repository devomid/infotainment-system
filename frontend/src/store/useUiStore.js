import { create } from 'zustand';

const useUIStore = create((set) => ({
    quickControlOpen: false,
    setQuickControlOpen: (v) => set({ quickControlOpen: v }),

    quickControlBtnShow: true,
    setQuickControlBtnShow: (v) => set({ quickControlBtnShow: v }),

    // isAnimating: false,
    // setAnimating: (v) => set({ isAnimating: v }),
}));

export default useUIStore;