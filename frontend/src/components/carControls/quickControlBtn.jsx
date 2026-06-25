import { Box } from "@mui/joy";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import touchIcon from "../../assets/oneTouch.png";
import homeIcon from "../../assets/home.png";
import useUIStore from "../../store/useUiStore";

const MotionBox = motion(Box);

function QuickControls() {
    const location = useLocation();
    const navigate = useNavigate();

    const setOpen = useUIStore((s) => s.setQuickControlOpen);
    const setShow = useUIStore((s) => s.setQuickControlBtnShow);
    const show = useUIStore((s) => s.quickControlBtnShow);
    const modalOpen = useUIStore((s) => s.quickControlOpen);

    const isHome = location.pathname === "/";
    const showHome = !isHome;

    const visible = show && !modalOpen;

    // 👇 tighter spacing (adjust this if needed: 45–60 is sweet spot)
    const GAP = 52;

    return (
        <Box
            sx={{
                position: "fixed",
                top: "50%",
                left: 25,
                transform: "translateY(-50%)",
                zIndex: 9999,
            }}
        >
            {/* QUICK CONTROL BUTTON */}
            <MotionBox
                onClick={() => {
                    setOpen(true);
                    setShow(false);
                }}
                animate={{
                    y: visible ? (showHome ? -GAP : 0) : 40,
                    opacity: visible ? 1 : 0,
                    scale: visible ? 1 : 0.85,
                }}
                transition={{
                    y: {
                        type: "spring",
                        stiffness: 160,
                        damping: 28,
                        mass: 1,
                    },
                    opacity: {
                        duration: 0.5,
                        ease: "easeOut",
                    },
                    scale: {
                        duration: 0.35,
                        ease: "easeOut",
                    },
                }}
                sx={{
                    width: 78,
                    height: 78,
                    borderRadius: "25%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "rgba(1,1,1,0.05)",
                    backdropFilter: "blur(4px) saturate(150%)",
                    cursor: "pointer",
                    border: "1px solid rgba(209, 213, 219, 0.7)",
                    position: "absolute",
                    top: 0,
                    boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`
                }}
            >
                <Box component="img" src={touchIcon} sx={{ width: 50 }} />
            </MotionBox>

            {/* HOME BUTTON */}
            <AnimatePresence>
                {visible && showHome && (
                    <MotionBox
                        key="home"
                        onClick={() => navigate("/")}
                        initial={{ opacity: 0, y: 40, scale: 0.9 }}
                        animate={{
                            opacity: 1,
                            y: GAP,
                            scale: 1,
                        }}
                        exit={{ opacity: 0, y: 40, scale: 0.9 }}
                        transition={{
                            duration: 0.9, // 👈 slow creamy fade
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        sx={{
                            width: 78,
                            height: 78,
                            borderRadius: "25%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: "rgba(1,1,1,0.05)",
                            backdropFilter: "blur(4px) saturate(150%)",
                            cursor: "pointer",
                            border: "1px solid rgba(209, 213, 219, 0.7)",
                            position: "absolute",
                            top: 0,
                            boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`
                        }}
                    >
                        <Box component="img" src={homeIcon} sx={{ width: 50 }} />
                    </MotionBox>
                )}
            </AnimatePresence>
        </Box>
    );
}

export default QuickControls;