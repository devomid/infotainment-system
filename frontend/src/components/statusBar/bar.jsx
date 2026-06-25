import { Box, Typography } from '@mui/joy'
import mitsubishilogo from '../../assets/mitsubishiLogo.png';
import galantLogo from '../../assets/galantLogo.png';
import BatteryChargingFullOutlinedIcon from '@mui/icons-material/BatteryChargingFullOutlined';
import SignalCellularAltRoundedIcon from '@mui/icons-material/SignalCellularAltRounded';
import WifiRoundedIcon from '@mui/icons-material/WifiRounded';

const Bar = () => {
  // const navigate = useNavigate();
  return (
    <Box sx={{
      height: '35px',
      width: '100%',
      bgcolor: 'rgba(1, 1, 1, 0.03)',
      display: "flex",
      alignItems: "center",
      gap: 1,
      minWidth: 120,
      paddingBottom: 0.4,
      justifyContent: 'space-between',
    }}>

      <Box sx={{
        display: "flex",
        alignSelf: 'center'
      }}>
        <Box component='img' src={mitsubishilogo} alt='mitsubishi logo' sx={{
          height: 43,
          width: "auto",
          objectFit: "contain",
          display: "block",
          alignSelf: 'center',
          filter: "brightness(1) invert(0)"
        }}></Box>
        <Box component='img' src={galantLogo} alt='galant logo' sx={{
          height: 28,
          width: "auto",
          objectFit: "contain",
          display: "block",
          alignSelf: 'center',
          filter: "brightness(1) invert(0)"
        }}></Box>
      </Box>


      <Box
        onClick={() => console.log('clock app to change clock appearance')}
        sx={{
          cursor: "pointer",
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          px: 2,
          py: 0.5,
          borderRadius: 2,
          transition: "0.2s",
          "&:active": {
            transform: "translateX(-50%) scale(0.95)",
          },
          "&:hover": {
            background: "rgba(255,255,255,0.08)",
          },
        }}
      >
        <Typography sx={{color:'rgba(1, 1, 1, 09)'}} level="title-md">
          {new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Typography>
      </Box>


      <Box sx={{ display: 'flex', alignItems: 'center', marginRight: 1, width:'10%', justifyContent:'space-evenly' }}>
        <WifiRoundedIcon style={{ fontSize: 25, color: 'rgba(1, 1, 1, 09)' }} />
        <SignalCellularAltRoundedIcon style={{ fontSize: 25, color: 'rgba(1, 1, 1, 09)'}} />
        <BatteryChargingFullOutlinedIcon style={{ fontSize: 25, color: 'rgba(1, 1, 1, 09)' }} />
      </Box>

    </Box>
  )
}

export default Bar;