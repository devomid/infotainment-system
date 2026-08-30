import { Box } from "@mui/joy";
import usePlayerStore from "../../store/usePlayerStore";
import usePageDetectStore from '../../store/usePagedetectStore';
import { useEffect } from 'react';

export default function MusicLibrary() {
    const setPlaylist = usePlayerStore((s) => s.setPlaylist);
    const playlist = usePlayerStore((s) => s.playlist);
    const playTrack = usePlayerStore((s) => s.playTrack);
    const grouped = usePlayerStore((s) => s.grouped);
    
    const pageIs = usePageDetectStore((s) => s.pageIs);
    const setPageIs = usePageDetectStore((s) => s.setPageIs);

    useEffect(() => {
        setPageIs("library");
    }, [setPageIs]);    
    const handleFiles = (e) => {
        const files = e.target.files;

        if (!files || files.length === 0) return;

        setPlaylist([...files].filter(f => f.type?.startsWith("audio")));
    };

    console.log("playlist", playlist);
    console.log("grouped", grouped);

    return (
        <Box sx={{ p: 2, height:'100%', overflowY:'auto'}}>
            {/* file picker */}
            <input
                type="file"
                accept="audio/*"
                multiple
                webkitdirectory="true"
                onChange={handleFiles}
            />

            {/* grouped library */}
            <Box sx={{ mt: 2 }}>
                {grouped && Object.keys(grouped).length > 0 &&
                    Object.entries(grouped).map(([folder, tracks]) => (
                    <Box key={folder} sx={{ mb: 2 }}>

                        <Box sx={{ fontWeight: "bold", mb: 1 }}>
                            {folder}
                        </Box>

                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                            {tracks.map((track, index) => (
                                <Box
                                    key={track.id}
                                    onClick={() => {
                                        const flatIndex =
                                            playlist.findIndex(t => t.id === track.id);

                                        playTrack(track, flatIndex);
                                    }}
                                    sx={{
                                        p: 1,
                                        borderRadius: 2,
                                        cursor: "pointer",
                                        bgcolor: "#f5f5f5",
                                        "&:hover": {
                                            bgcolor: "#e0e0e0",
                                        },
                                    }}
                                >
                                    {track.title}
                                </Box>
                            ))}
                        </Box>

                    </Box>
                ))}
            </Box>
        </Box>
    );
}