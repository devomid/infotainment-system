import { Box, Typography } from '@mui/joy';
import usePlayerStore from "../../store/usePlayerStore";
import { formatTime } from "../../utils/time"; // assume your helper

const PlayerProgressBar = () => {
    const currentTime = usePlayerStore((s) => s.currentTime);
    const duration = usePlayerStore((s) => s.duration);
    const seek = usePlayerStore((s) => s.seek);

    // ✅ SAFE NORMALIZATION
    const safeDuration =
        isFinite(duration) && duration > 0 ? duration : 0;

    const safeCurrent =
        isFinite(currentTime) ? currentTime : 0;

    const progress =
        safeDuration > 0
            ? safeCurrent / safeDuration
            : 0;

    return (
        <Box
            onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const percent = (e.clientX - rect.left) / rect.width;

                const clamped = Math.max(0, Math.min(percent, 1));

                if (safeDuration > 0) {
                    seek(safeDuration * clamped);
                }
            }}
            sx={{
                width: "100%",
                mb: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            {/* BAR */}
            <Box
                sx={{
                    width: "65%",
                    height: 15,
                    borderRadius: 999,
                    p: "3px",
                    bgcolor: "#e6e6e6",
                    boxShadow:
                        "inset -2px -2px 1px rgba(255,255,255,0.9), inset 3px 3px 2px rgba(0,0,0,0.08)",
                }}
            >
                <Box
                    sx={{
                        width: `${progress * 100}%`, // ✅ FIXED
                        height: "100%",
                        borderRadius: 999,
                        background:
                            "linear-gradient(90deg, #101010 0%, #3a3a3a 100%)",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                        transition: "width 0.1s linear", // smooth car feel
                    }}
                />
            </Box>

            {/* TIME */}
            <Box
                sx={{
                    width: "65%",
                    display: "flex",
                    justifyContent: "space-between",
                    px: 0.5,
                }}
            >
                <Typography level="body-xs" sx={{ color: "rgba(0,0,0,0.55)" }}>
                    {formatTime(safeCurrent)} {/* ✅ FIXED */}
                </Typography>

                <Typography level="body-xs" sx={{ color: "rgba(0,0,0,0.55)" }}>
                    {safeDuration ? formatTime(safeDuration) : "--:--"}
                </Typography>
            </Box>
        </Box>
    );
};

export default PlayerProgressBar;