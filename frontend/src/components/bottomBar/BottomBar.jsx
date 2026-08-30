import { Box } from "@mui/joy";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { desktopRegistry } from "../../data/desktops";
import usePageDetectStore from '../../store/usePagedetectStore';

const MotionBox = motion(Box);

export default function BottomBar() {
    const Navigate = useNavigate();
    const location = useLocation();

    const pageIs = usePageDetectStore((s) => s.pageIs);
    const setPageIs = usePageDetectStore((s) => s.setPageIs);

    const hiddenButtonByPage = {
        home: "Home",
        media: "Media",
        library: "Library",
        player: "Player",
        nav: "Navigation",
        climate: "Climate"
    };

    return (
        <AnimatePresence>
            {location.pathname !== "/" && (
                <Box
                    sx={{
                        position: "fixed",
                        bottom: 35, // 👈 moved up from edge
                        left: "50%",
                        transform: "translateX(-50%)",
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: 2
                    }}
                >
                    {desktopRegistry.filter((desktop) => desktop.title !== hiddenButtonByPage[pageIs])
                        .map((desktop) => (
                            <MotionBox
                                onClick={() => Navigate(`/${desktop.path ?? ''}`)}
                                key={desktop.title}
                                initial={{ y: 80, opacity: 0, scale: 0.85 }}
                                animate={{
                                    y: 0,
                                    opacity: 1,
                                    scale: 1,
                                    x: desktop.x,
                                }}
                                exit={{ y: 80, opacity: 0, scale: 0.85 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 260,
                                    damping: 20,
                                }}
                                sx={{
                                    width: 68,
                                    height: 68,
                                    borderRadius: "25%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    bgcolor: "rgba(1,1,1,0.05)",
                                    backdropFilter: "blur(4px) saturate(150%)",
                                    boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`,
                                    border: "1px solid rgba(209, 213, 219, 0.7)",
                                    cursor: "pointer",
                                    filter: "drop-shadow(-5px 15px 6px rgb(255, 255, 255))"
                                }}
                            >
                                <Box
                                    component="img"
                                    src={desktop.icon}
                                    sx={{
                                        width: 32,
                                        height: 32,
                                        objectFit: "contain",
                                    }}
                                />
                            </MotionBox>
                        ))}
                </Box>
            )}
        </AnimatePresence>
    );
}