import { Box, Typography } from "@mui/joy";

function GreetingLayer() {
    return (
        <Box sx={{
            display: 'flex',
            flexDirection:'column',
            justifyContent: 'center',
            alignItems: 'center',
            mt:28
        }}>
            <Typography level='h1'>
                Good Afternoon
            </Typography>
            <Typography level='h5'>
                choose your activity
            </Typography>
       </Box>
    )
};
export default GreetingLayer;