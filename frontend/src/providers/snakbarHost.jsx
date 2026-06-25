import { Snackbar, Button } from "@mui/joy";
import useSnackbarStore from "../store/useSnakbarStore.js";

export default function SnackbarHost() {
    const {
        open,
        message,
        Icon,
        color,
        duration,
        hideSnackbar,
    } = useSnackbarStore();

    return (
        <Snackbar
            sx={{
                width: '50%',
                border: "1px solid rgba(209, 213, 219, 0.7)",
                bgcolor:
                    color === "danger"
                        ? "rgba(255, 38, 38, 0.4)"
                        : color === "warning"
                            ? "rgba(255, 234, 0, 0.4)"
                            : color === "success"
                                ? "rgba(32, 255, 136, 0.4)"
                                : color === "info"
                                    ? "rgba(10, 176, 237, 0.4)"
                                    : "rgba(30, 30, 30, 0.75)",
                color: "#111827",
                backdropFilter: "blur(15px)",
                boxShadow: `
    inset 0 1px 0 rgba(255,255,255,0.4),
    inset 0 -1px 0 rgba(255,255,255,0.05),
    0 10px 30px rgba(0,0,0,0.25)
  `
            }}
            variant="solid"
            size="md"
            open={open}
            onClose={hideSnackbar}
            autoHideDuration={duration}
            color={color}
            anchorOrigin={{ vertical: "top", horizontal: "center" }}
            startDecorator={Icon ? <Icon /> : null}
            endDecorator={
                <Button sx={{ color: "#111827" }} size="sm" variant="plain" onClick={hideSnackbar}>
                    Dismiss
                </Button>
            }
        >
            {message}
        </Snackbar>
    );
}