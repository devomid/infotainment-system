import { Box } from "@mui/joy";
import gas from '../../assets/gasPumpIcon.png';
import useUIStore from '../../store/useUiStore';
import trunk from '../../assets/trunk.png';
import hood from '../../assets/hood.png';
import DangerousIcon from '@mui/icons-material/Dangerous';
import useSnackbarStore from "../../store/useSnakbarStore";
import useScreenFxStore from "../../store/useScreenFxStore";


function QuickControlModal() {
    const open = useUIStore((state) => state.quickControlOpen);
    const setOpen = useUIStore((state) => state.setQuickControlOpen);
    const setShow = useUIStore((state) => state.setQuickControlBtnShow);

    const showSnackbar = useSnackbarStore((state) => state.showSnackbar)
    const triggerFlash = useScreenFxStore((s) => s.triggerFlash);

    return (
        <Box onClick={() => {
            setOpen(false);
            setShow(true);
        }}
            sx={{ height: '100%', width: '100%', position: 'fixed', inset: 0, backdropFilter: open ? 'blur(5px) saturate(250%)' : 'blur(0px)', opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none', transition: 'all .3s ease', zIndex: 1000, display: 'flex', justifyContent: 'flex-start', alignItems: 'center', }}>

            <Box onClick={(e) => e.stopPropagation()} sx={{
                boxShadow: `
    inset 0 1px 0 rgba(255,255,255,0.4),
    inset 0 -1px 0 rgba(255,255,255,0.05),
    0 10px 30px rgba(0,0,0,0.25)
  `, position: 'fixed', left: 25, width: '10%', height: '45%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around', mt: 3, bgcolor: 'rgba(159, 159, 159, 0.12)', borderRadius: 20, transform: open ? 'translateX(0)' : 'translateX(-150%)', transition: 'transform .3s cubic-bezier(.4,0,.2,1)', border: '1px solid rgba(209, 213, 219, 0.3)',
            }}>

                <Box component="img" src={trunk} alt='Trunk' onClick={() => {
                    // trunckOpen(true);
                    setOpen(false);
                    setShow(true);
                    showSnackbar("Trunck is OPEN!", DangerousIcon, 'danger', 30000);
                    triggerFlash(7, 200);
                }} sx={{
                    width: "60px",
                    height: "auto",
                    objectFit: "contain",
                    display: "block",
                    filter: "brightness(1) invert(0) drop-shadow(-5px 15px 6px rgb(255, 255, 255))",
                    transition: "0.1s",
                    "&:active": {
                        transform: "scale(2.2)",
                        filter: "drop-shadow(2px 4px 6px rgba(255, 191, 0, 0.89))",
                    }
                }} />
                <Box component="img" src={gas} alt='Gas' onClick={() => {
                    // gasOpen(true);
                    setOpen(false);
                    setShow(true);
                    showSnackbar("Gas door is OPEN!", DangerousIcon, 'danger', 30000)
                    triggerFlash(7, 200);
                }} sx={{
                    width: "50px",
                    height: "auto",
                    objectFit: "contain",
                    display: "block",
                    filter: "brightness(1) invert(0) drop-shadow(-5px 15px 6px rgb(255, 255, 255))",
                    transition: "0.1s",
                    "&:active": {
                        transform: "scale(2.2)",
                        filter: "drop-shadow(2px 4px 6px rgba(255, 191, 0, 0.89))",
                    }
                }} />
                <Box component="img" src={hood} alt='Hood' onClick={() => {
                    // hoodOpen(true);
                    setOpen(false);
                    setShow(true);
                    showSnackbar("Hood is OPEN!", DangerousIcon, 'danger', 30000)
                    triggerFlash(7, 200);
                }} sx={{
                    width: "60px",
                    height: "auto",
                    objectFit: "contain",
                    display: "block",
                    filter: "brightness(1) invert(0) drop-shadow(-5px 15px 6px rgb(255, 255, 255))",
                    transition: "0.1s",
                    "&:active": {
                        transform: "scale(2.2)",
                        filter: "drop-shadow(2px 4px 6px rgba(255, 191, 0, 0.89))",
                    }
                }} />

            </Box>
        </Box>

    )
}

export default QuickControlModal;

