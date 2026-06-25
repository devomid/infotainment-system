import { Box, Typography } from '@mui/joy';
import usePlayerStore from "../../store/usePlayerStore";


const TrackInfo = () => {
    const track = usePlayerStore((s) => s.currentTrack);

    if (!track)
        return (
            <Box sx={{
                width: '80%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                <Typography>No track to show info</Typography>
            </Box>
        );

    return (
        <Box sx={{
            width: '80%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <Typography>{track.title}</Typography>
        </Box>
    )
}

export default TrackInfo
