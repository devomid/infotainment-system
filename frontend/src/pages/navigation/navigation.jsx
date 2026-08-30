import { useEffect, useRef, useState } from "react";
import { Box } from "@mui/joy";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import LoadingScreen from "./loadingScreen";
import usePageDetectStore from '../../store/usePagedetectStore';

maplibregl.setRTLTextPlugin(
    "https://unpkg.com/@mapbox/mapbox-gl-rtl-text/dist/mapbox-gl-rtl-text.js",
    true
);

export default function Navigation({ focus }) {
    const pageIs = usePageDetectStore((s) => s.pageIs);
    const setPageIs = usePageDetectStore((s) => s.setPageIs);

    useEffect(() => {
        setPageIs("nav");
    }, [setPageIs]);

    const mapContainer = useRef(null);
    const map = useRef(null);
    const markerRef = useRef(null);

    const [location, setLocation] = useState(null);

    // 1. WATCH POSITION
    useEffect(() => {
        const watchId = navigator.geolocation.watchPosition(
            (position) => {
                setLocation([
                    position.coords.longitude,
                    position.coords.latitude,
                ]);
            },
            console.error,
            { enableHighAccuracy: true }
        );

        return () => navigator.geolocation.clearWatch(watchId);
    }, []);

    // 2. CREATE MAP ONCE
    useEffect(() => {
        if (!location || map.current) return;

        map.current = new maplibregl.Map({
            container: mapContainer.current,
            style: "https://tiles.openfreemap.org/styles/bright",
            center: location,
            zoom: 16,
        });

        map.current.addControl(new maplibregl.NavigationControl(), "top-right");

        const markerElement = document.createElement("div");
        markerElement.style.width = "13px";
        markerElement.style.height = "13px";
        markerElement.style.borderRadius = "50%";
        markerElement.style.background = "#2196f3";
        markerElement.style.border = "4px solid white";

        markerRef.current = new maplibregl.Marker({
            element: markerElement,
        })
            .setLngLat(location)
            .addTo(map.current);
    }, [location]);

    // 3. RESIZE OBSERVER (keep ONE only)
    useEffect(() => {
        if (!mapContainer.current || !map.current) return;

        const observer = new ResizeObserver(() => {
            map.current?.resize();
        });

        observer.observe(mapContainer.current);

        return () => observer.disconnect();
    }, []);

    // 4. CONTROL INTERACTIONS
    useEffect(() => {
        if (!map.current) return;

        if (focus) {
            map.current.doubleClickZoom.disable();
            map.current.dragPan.disable();
            map.current.scrollZoom.disable();
        } else {
            map.current.doubleClickZoom.enable();
            map.current.dragPan.enable();
            map.current.scrollZoom.enable();
        }
    }, [focus]);

    // 5. EARLY RETURN LAST (NO HOOKS AFTER THIS)
    if (!location) {
        return <LoadingScreen />;
    }

    return (
        <Box sx={{ position: "absolute", inset: 0 }}>
            <Box
                ref={mapContainer}
                sx={{ width: "100%", height: "100%" }}
            />
        </Box>
    );
}