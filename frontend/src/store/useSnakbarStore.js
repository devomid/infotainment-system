import { create } from "zustand";

const useSnackbarStore = create((set) => ({
    open: false,
    message: "",
    Icon: null,
    color: "success",
    duration: 3000,

    showSnackbar: (message, Icon = null, color = "success", duration = 3000) =>
        set({
            open: true,
            message,
            Icon,
            color,
            duration,
        }),

    hideSnackbar: () =>
        set({
            open: false,
        }),
}));

export default useSnackbarStore;