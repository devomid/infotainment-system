import { Box } from '@mui/joy';
import playerIcon from '../../assets/media.png';
import libraryIcon from '../../assets/musicLibrary.png'
import usePlayerStore from '../../store/usePlayerStore';

const LibraryBtn = () => {
    const mediaScreen = usePlayerStore((s) => s.mediaScreen);
    const setMediaScreen = usePlayerStore((s) => s.setMediaScreen);
    const layoutMode = usePlayerStore((s) => s.layoutMode);

    const isLibrary = mediaScreen === "library";

    const toggleScreen = () => {
        setMediaScreen(isLibrary ? "player" : "library");
    };

    return (
        <Box
            onClick={toggleScreen}
            sx={{
                width: 78,
                height: 78,
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                backdropFilter: "blur(10px)",
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(209, 213, 219, 0.7)",

                boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px 8px 16px rgba(0,0,0,0.15)`,

                position: "absolute",

                bottom: '50%',
                right:25,
                
            }}>
            <Box component="img" src={isLibrary ? playerIcon : libraryIcon} sx={{ width: 32 }} />

        </Box>
    )
}

export default LibraryBtn


