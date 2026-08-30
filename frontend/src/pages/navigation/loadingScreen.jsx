import { Box } from "@mui/joy";
import bg from "../../assets/bg.jpg";
import nav from "../../assets/nav.png";
import CircularProgress from '@mui/joy/CircularProgress';


function LoadingScreen() {
    
    return (
        <Box
            sx={{
                width: "100%",
                height: "100%",   // 🔥 IMPORTANT

                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,

                backgroundImage: `url(${bg})`,
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
            }}
        >
            <CircularProgress size="lg" color="success" thickness={1} variant="plain" value={17} >
                <Box component="img"
                    src={nav}
                    sx={{
                        width: 32,
                        height: 32,
                        objectFit: "contain",
                    }}>
                </Box>
            </CircularProgress>

        </Box>
    );
}

export default LoadingScreen;