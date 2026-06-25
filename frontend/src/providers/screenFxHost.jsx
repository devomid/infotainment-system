import useScreenFxStore from "../store/useScreenFxStore";

export default function ScreenFxHost() {
    const flashing = useScreenFxStore((s) => s.flashing);
    const visible = useScreenFxStore((s) => s.visible);

    if (!flashing) return null;

    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 99999,
                pointerEvents: "none",

                // smoother + less jittery than 110ms
                transition: "opacity 20ms ease-in-out",

                opacity: visible ? 1 : 0,

                background:
                    "radial-gradient(circle at center, rgba(255, 0, 0, 0.45), rgba(0, 247, 255, 0.15))",

                // 🔥 IMPORTANT: make filter STATIC (no transitions)
                backdropFilter: "blur(10px) saturate(190%)",
                WebkitBackdropFilter: "blur(10px) saturate(190%)",
            }}
        />
    );
}