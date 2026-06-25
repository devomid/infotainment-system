import { Box, Typography } from '@mui/joy';

const WidgetsBar = () => {
    return (
        <>
            <Box sx={{
                            width: 78,
                            height: 78,
                            borderRadius: "25%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: "rgba(1,1,1,0.05)",
                            backdropFilter: "blur(4px) saturate(150%)",
                            cursor: "pointer",
                            border: "1px solid rgba(209, 213, 219, 0.7)",
                            boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`
                        }}>
                <Typography>23 kmh</Typography>
            </Box>

            <Box sx={{
                            width: 78,
                            height: 78,
                            borderRadius: "25%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: "rgba(1,1,1,0.05)",
                            backdropFilter: "blur(4px) saturate(150%)",
                            cursor: "pointer",
                            border: "1px solid rgba(209, 213, 219, 0.7)",
                            boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`
                        }}>
                <Typography>37°C</Typography>
            </Box>

            <Box sx={{
                            width: 78,
                            height: 78,
                            borderRadius: "25%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: "rgba(1,1,1,0.05)",
                            backdropFilter: "blur(4px) saturate(150%)",
                            cursor: "pointer",
                            border: "1px solid rgba(209, 213, 219, 0.7)",
                            boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`
                        }}>
                <Typography>NW</Typography>
            </Box>

            <Box sx={{
                            width: 78,
                            height: 78,
                            borderRadius: "25%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: "rgba(1,1,1,0.05)",
                            backdropFilter: "blur(4px) saturate(150%)",
                            cursor: "pointer",
                            border: "1px solid rgba(209, 213, 219, 0.7)",
                            boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`
                        }}>
                <Typography textAlign='center'>Mon Jun 22</Typography>
            </Box>
        </>
    )
}

export default WidgetsBar