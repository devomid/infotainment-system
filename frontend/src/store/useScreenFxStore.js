import { create } from "zustand";

let interval = null;

const useScreenFxStore = create((set) => ({
    flashing: false,
    visible: false,

    triggerFlash: (count = 5, speed = 200) => {
        // hard stop any previous run
        if (interval) {
            clearInterval(interval);
            interval = null;
        }

        set({ flashing: true, visible: false });

        let i = 0;
        let on = false;

        interval = setInterval(() => {
            on = !on;

            set({ visible: on });

            if (on) i++;

            if (i >= count) {
                clearInterval(interval);
                interval = null;

                set({ flashing: false, visible: false });
            }
        }, speed);
    },
}));

export default useScreenFxStore;