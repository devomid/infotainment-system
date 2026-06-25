import { Box } from '@mui/joy';
import albumArt from '../../assets/albumArt.png'

const AlbumArt = () => {
    return (
        <Box
            sx={{
                width: 380,
                height: 470,
                borderRadius: 115,
                boxShadow:
                    '-8px -8px 16px rgba(255,255,255,0.8), 8px 8px 16px rgba(0,0,0,0.15)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}>
            <Box component='img' src={albumArt} sx={{ width: '70%' }} />
        </Box>
    )
}

export default AlbumArt