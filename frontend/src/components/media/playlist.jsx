import { Box } from '@mui/joy';
import PlayerProgressBar from './playerProgressBar';

const Playlist = () => {
    return (
        <Box
            sx={{
                flex: 1,
                minWidth:0,
                height: '90%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 115,
                flexDirection: 'column',
                mr:10
            }}
        >

            <PlayerProgressBar/>

            <Box
                sx={{
                    width: 842,
                    height: 532,
                    borderRadius: 115,
                    // boxShadow:`-6px -6px 12px rgba(255,255,255,0.8), 6px 6px 12px rgba(0,0,0,0.12)`,
                    display: 'flex',
                    alignItems: 'center',
                    gap:5
                }}
            >
                <Box
                    sx={{
                        width: 500,
                        height: 455,
                        borderRadius: 115,
                        boxShadow:
                            '-8px -8px 16px rgba(255,255,255,0.8), 8px 8px 16px rgba(0,0,0,0.15)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        background:
                            "linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0.06))",
                    }}>
                    
                    </Box>
                <Box
                    sx={{
                        width: 380,
                        height: 455,
                        borderRadius: 115,
                        boxShadow:
                            '-8px -8px 16px rgba(255,255,255,0.8), 8px 8px 16px rgba(0,0,0,0.15)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        background:
                            "linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0.06))",
                    }}>
                    
                    </Box>
            </Box>
        </Box>
    );
};

export default Playlist;