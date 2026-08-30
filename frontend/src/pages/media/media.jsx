import { Box } from "@mui/joy";
import { motion, AnimatePresence } from "framer-motion";
import Player from "./player";
import MusicLibrary from "./musicLibrary";
import usePlayerStore from "../../store/usePlayerStore";
import LibraryBtn from "../../components/media/libraryBtn";
import usePageDetectStore from "../../store/usePagedetectStore";
import { useEffect } from 'react';


const MotionBox = motion(Box);

const Media = () => {
    const mediaScreen = usePlayerStore((s) => s.mediaScreen);
    const pageIs = usePageDetectStore((s) => s.pageIs);
    const setPageIs = usePageDetectStore((s) => s.setPageIs);

    useEffect(() => {
        setPageIs("media");
    }, [setPageIs]);
    return (
        <Box sx={{ width: "100%", height: "100%", position: "relative" }}>
            <LibraryBtn />


            {/* SCREEN LAYER */}
            <AnimatePresence mode="wait">
                {mediaScreen === "player" && (
                    <MotionBox
                        key="player"
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                        sx={{ width: "100%", height: "100%" }}
                    >
                        <Player />
                    </MotionBox>
                )}

                {mediaScreen === "library" && (
                    <MotionBox
                        key="library"
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                        sx={{ width: "100%", height: "100%" }}
                    >
                        <MusicLibrary />
                    </MotionBox>
                )}
            </AnimatePresence>

            <Box sx={{
                position: "absolute",
                right: 25,
                top: 20,
                width: 70,
                height: 70,
                borderRadius: "20px",
                backdropFilter: "blur(10px)",
                background: "rgba(255,255,255,0.08)",
            }}>
            </Box>
        </Box>
    );
};

export default Media;