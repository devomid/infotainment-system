import { Box } from "@mui/joy";
import { useState, useMemo, useEffect } from "react";
import DesktopSlider from "../../components/home/desktopSlider";
import WidgetsBar from "../../components/widgets/widgetsBar";
import useDesktopStore from "../../store/useDesktopStore";
import { desktopRegistry } from '../../data/desktops';
import usePageDetectStore from "../../store/usePagedetectStore";
import useUIStore from "../../store/useUiStore";

function Home() {
    const order = useDesktopStore((s) => s.order);
    const setOrder = useDesktopStore((s) => s.setOrder);
    const pageIs = usePageDetectStore((s) => s.pageIs);
    const setPageIs = usePageDetectStore((s) => s.setPageIs);
    const setIsSplitScreen = useUIStore((s) => s.setIsSplitScreen);

    const isValidOrder = Array.isArray(order) && order.length > 0;
    const safeOrder = isValidOrder ? order : [];

    const [focus, setFocus] = useState(null);

    const desktopMap = useMemo(() => {
        return Object.fromEntries(
            desktopRegistry.map((d) => [d.id, d])
        );
    }, []);

    const items = safeOrder
        .map((id) => desktopMap[Number(id)])
        .filter(Boolean);
    const LeftApp = items[0]?.component;
    const RightApp = items[1]?.component;

    function handleDoubleClick(side) {
        setFocus((prev) => (prev === side ? null : side));
    }

    useEffect(() => {
        setPageIs("home");

    }, [setPageIs]);

    useEffect(() => {
        setIsSplitScreen(true);

        return () => {
            setIsSplitScreen(false);
        };
    }, );

    return (
        <Box
            sx={{
                height: "100%",
                width: "100%",
                position: "relative",
                background: "transparent",
                overflow: "hidden",
            }}
        >
            {/* SPLIT SCREEN */}
            <Box
                sx={{
                    position: "absolute",
                    top: 5,
                    left: 0,
                    width: "100%",
                    height: "98%",
                    display: "flex",
                    gap: 3,
                    // padding: 2,
                    boxSizing: "border-box",
                }}
            >
                {/* LEFT APP */}
                <Box
                    onDoubleClick={(e) => {
                        e.stopPropagation();
                        handleDoubleClick("left");
                    }}
                    sx={{
                        flex:
                            focus === "right"
                                ? 0
                                : focus === "left"
                                    ? 2
                                    : 1,

                        opacity:
                            focus === "right"
                                ? 0
                                : 1,

                        pointerEvents:
                            focus === "right"
                                ? "none"
                                : "auto",

                        transform:
                            focus === "left"
                                ? "scale(1.02)"
                                : "scale(1)",

                        transition: "all 0.35s ease",

                        minWidth: 0,
                        minHeight: 0,
                        position: "relative",
                        borderRadius: 25,
                        overflow: "hidden",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",

                        WebkitMaskImage: `linear-gradient(to right, transparent 0%, black 10%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 85%, transparent 100%)`,
                        WebkitMaskComposite: "intersection",
                        maskImage: `linear-gradient(to right, transparent 0%, black 10%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 85%, transparent 100%)`,
                        maskComposite: "intersect",
                    }}
                >
                    <Box sx={{ width: "100%", height: "100%" }}>
                        {LeftApp && <LeftApp focus={focus === "right"} />}
                    </Box>
                </Box>
                <Box
                    sx={{
                        height: "55%",
                        position: "absolute",
                        left: "50%",
                        top: "32%",
                        transform: "translate(-50%, -50%)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: 2,
                    }}
                >
                    <WidgetsBar />
                </Box>

                {/* RIGHT APP */}
                <Box
                    onDoubleClick={(e) => {
                        e.stopPropagation();
                        handleDoubleClick("right");
                    }}
                    sx={{
                        flex:
                            focus === "left"
                                ? 0
                                : focus === "right"
                                    ? 2
                                    : 1,

                        opacity:
                            focus === "left"
                                ? 0
                                : 1,

                        pointerEvents:
                            focus === "left"
                                ? "none"
                                : "auto",

                        transform:
                            focus === "right"
                                ? "scale(1.02)"
                                : "scale(1)",

                        transition: "all 0.35s ease",

                        minWidth: 0,
                        minHeight: 0,
                        position: "relative",
                        borderRadius: 25,
                        overflow: "hidden",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",

                        WebkitMaskImage: `linear-gradient(to right, transparent 0%, black 10%, black 85%, transparent 100%),linear-gradient(to bottom, transparent 0%, black 10%, black 85%, transparent 100%)`,
                        WebkitMaskComposite: "intersection",
                        maskImage: `linear-gradient(to right, transparent 0%, black 10%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 1%, black 85%, transparent 100%)`,
                        maskComposite: "intersect",
                    }}
                >
                    <Box sx={{ width: "100%", height: "100%" }}>
                        {RightApp && <RightApp focus={focus === "left"} />}
                    </Box>
                </Box>
            </Box>

            {/* DOCK / SLIDER */}
            <Box
                sx={{
                    width: "100%",
                    position: "absolute",
                    bottom: 20,
                }}
            >
                <DesktopSlider items={items} setOrder={setOrder} />
            </Box>
        </Box>
    );
}

export default Home;




