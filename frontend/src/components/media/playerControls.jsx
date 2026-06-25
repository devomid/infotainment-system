import { Box } from '@mui/joy';
import play from '../../assets/play.png'
import pause from '../../assets/pause.png'
import next from '../../assets/next.png'
import prev from '../../assets/prev.png'
import shuffle from '../../assets/shuffle.png'
import repeat from '../../assets/repeat.png'
import usePlayerStore from "../../store/usePlayerStore";



const PlayerControls = () => {

    const togglePlay =
        usePlayerStore((s) => s.togglePlay);

    const nextTrack =
        usePlayerStore((s) => s.nextTrack);

    const prevTrack =
        usePlayerStore((s) => s.prevTrack);

    const isPlaying =
        usePlayerStore((s) => s.isPlaying);

    return (
        <Box
            sx={{
                mt: 2,
                ml:22,
                gap:6,
                display: "flex",
                flexDirection:'column',
                alignItems: "center",
                justifyContent: "space-between",
            }}
        >


            <Box sx={{
                mb:4,
                width: 40,
                height: 40,
                borderRadius: "25%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(10px) saturate(150%)",
                cursor: "pointer",
                boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`,
                "&:active": {
                    boxShadow: `inset 0 2px 4px rgba(0,0,0,0.4),
                                inset 0 -1px 2px rgba(255,255,255,0.05)`,
                },
            }}>
                <Box
                    component="img"
                    src={shuffle}
                    sx={{
                        width: 20,
                        height: 20,
                        opacity: 0.5,
                        "&:active": {
                            transform: "scale(0.9)",
                        },
                    }}
                />
            </Box>


            <Box
                onClick={() => {
                    prevTrack();
                }}
                sx={{
                    width: 62,
                    height: 62,
                    borderRadius: "25%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backdropFilter: "blur(10px) saturate(150%)",
                    cursor: "pointer",
                    boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`,
                    "&:active": {
                        boxShadow: `inset 0 2px 4px rgba(0,0,0,0.4),
                                inset 0 -1px 2px rgba(255,255,255,0.05)`,
                    },
                }}>
                <Box
                    component="img"
                    src={prev}
                    sx={{
                        width: 42,
                        height: 42,
                        opacity: 0.7,
                        "&:active": {
                            transform: "scale(0.9)",
                        },
                    }}
                />
            </Box>


            <Box
                onClick={() => {
                    togglePlay();
                }}
                sx={{
                    width: 78,
                    height: 78,
                    borderRadius: "25%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backdropFilter: "blur(4px) saturate(150%)",
                    cursor: "pointer",
                    boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`,
                    "&:active": {
                        boxShadow: `inset 0 2px 4px rgba(0,0,0,0.4),
                                inset 0 -1px 2px rgba(255,255,255,0.05)`,
                    },
                }}>
                {isPlaying ? (
                    <Box
                        component="img"
                        src={pause}
                        sx={{
                            width: 58,
                            height: 58,
                            "&:active": {
                                transform: "scale(0.9)",
                            },
                        }}
                    />

                ) : (
                    <Box
                        component="img"
                        src={play}
                        sx={{
                            width: 58,
                            height: 58,
                            "&:active": {
                                transform: "scale(0.9)",
                            },
                        }}
                    />
                )}
            </Box>


            <Box
                onClick={() => {
                    nextTrack();
                }}
                sx={{
                    width: 62,
                    height: 62,
                    borderRadius: "25%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backdropFilter: "blur(10px) saturate(150%)",
                    cursor: "pointer",
                    boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`,
                    "&:active": {
                        boxShadow: `inset 0 2px 4px rgba(0,0,0,0.4),
                                inset 0 -1px 2px rgba(255,255,255,0.05)`,
                    },
                }}>
                <Box
                    component="img"
                    src={next}
                    sx={{
                        width: 42,
                        height: 42,
                        opacity: 0.7,
                        "&:active": {
                            transform: "scale(0.9)",
                        },
                    }}
                />
            </Box>


            <Box sx={{
                mt:4,
                width: 40,
                height: 40,
                borderRadius: "25%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(10px) saturate(150%)",
                cursor: "pointer",
                boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`,
                "&:active": {
                    boxShadow: `inset 0 2px 4px rgba(0,0,0,0.4),
                                inset 0 -1px 2px rgba(255,255,255,0.05)`,
                },
            }}>
                <Box
                    component="img"
                    src={repeat}
                    sx={{
                        width: 20,
                        height: 20,
                        opacity: 0.5,
                        "&:active": {
                            transform: "scale(0.9)",
                        },
                    }}
                />
            </Box>
        </Box>
    )
}

export default PlayerControls