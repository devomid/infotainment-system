import { Box, Typography, Switch } from '@mui/joy';
import usePageDetectStore from '../../store/usePagedetectStore';
import { useEffect, useState } from 'react';
import useUIStore from '../../store/useUiStore';
import fanIcon from "../../assets/fan.png"
import minus from "../../assets/minus.png"
import plus from "../../assets/plus.png"
import bodyIcon from "../../assets/acBody.png"
import bodyIconMirror from "../../assets/acBodyRight.png"
import wind from "../../assets/wind.png"
import windMirror from "../../assets/windMirror.png"
import cold from '../../assets/cold.png'
import warm from '../../assets/warm.png'


const Climate = () => {
  const setPageIs = usePageDetectStore((s) => s.setPageIs);
  const isSplitScreen = useUIStore((s) => s.isSplitScreen);

  const [dark, setDark] = useState(false);


  useEffect(() => {
    setPageIs("climate");
  }, [setPageIs]);

  return (
    <>
      {isSplitScreen ? (
        <Box sx={{
          height: '100%',
          width: "100%",
          display: 'flex',
          position: 'relative',
          // bgcolor: 'red'
        }}>
          <Typography>split</Typography>
        </Box>

      ) : (

        <Box sx={{
          height: '100%',
          width: "100%",
          // bgcolor: 'blue',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}>

          <Box sx={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: 128,
            height: 128,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            zIndex: 10,
          }}>
            < Box component="img" src={fanIcon} sx={{ width: 25, height: 25 }} />
          </Box>

          {/* left */}



          <Box sx={{
            display: 'flex',
            height: '100%',
            width: '50%',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'end',
          }}>


            {/* Body */}
            <Box sx={{
              display: 'flex',
              position: 'relative',
              justifyContent: 'center',
              alignItems: 'center',
              width: '50%',
              height: 'auto%',
            }}>
              <Box component="img" src={bodyIcon} sx={{ width: '80%' }} />
              <Box sx={{
                width: 72,
                height: 72,
                borderRadius: "25%",
                display: "flex",
                position: 'absolute',
                top: 25,
                left: 90,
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
                < Box component="img" src={windMirror} sx={{ width: 50, height: 50 }} />
              </Box>



              <Box sx={{
                width: 72,
                height: 72,
                borderRadius: "25%",
                display: "flex",
                position: 'absolute',
                bottom: 40,
                right: 260,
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
                < Box component="img" src={windMirror} sx={{ width: 50, height: 50 }} />
              </Box>

              {/* seat warm/cool */}
              <Box sx={{
                width: 172,
                height: 72,
                display: "flex",
                position: 'absolute',
                right: 20,
                top: 259,
                borderRadius: 20,
                backdropFilter: "blur(4px) saturate(150%)",
                alignItems: "center",
                justifyContent: "space-evenly",
                boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`,
              }}>

                <Box sx={{
                  width: '47%',
                  height: '100%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  "&:active": {
                    boxShadow: `inset 0 2px 4px rgba(0,0,0,0.4),
                                inset 0 -1px 2px rgba(255,255,255,0.05)`},
                  borderRadius: 20
                }}>
                  < Box component="img" src={cold} sx={{ width: 24, height: 24 }} />

                </Box>

                <Box sx={{
                  width: '17%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <Box sx={{
                    height: '100%',
                    width: '50%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 1
                  }}>
                    <Box sx={{ width: 10, height: 10, bgcolor: 'lightgray', borderRadius: '25%', mt: 1 }} />
                    <Box sx={{ width: 10, height: 10, bgcolor: 'lightgray', borderRadius: '25%' }} />
                    <Box sx={{ width: 10, height: 10, bgcolor: 'lightgray', borderRadius: '25%', mb: 1 }} />
                  </Box>

                  <Box sx={{
                    height: '100%',
                    width: '50%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 1
                  }}>
                    <Box sx={{ width: 10, height: 10, bgcolor: 'lightgray', borderRadius: '25%', mt: 1 }} />
                    <Box sx={{ width: 10, height: 10, bgcolor: 'lightgray', borderRadius: '25%' }} />
                    <Box sx={{ width: 10, height: 10, bgcolor: 'red', borderRadius: '25%', mb: 1 }} />
                  </Box>
                </Box>

                <Box sx={{
                  width: '47%',
                  height: '100%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  "&:active": {
                    boxShadow: `inset 0 2px 4px rgba(0,0,0,0.4),
                                inset 0 -1px 2px rgba(255,255,255,0.05)`},
                  borderRadius: 20
                }}>
                  < Box component="img" src={warm} sx={{ width: 24, height: 24 }} />
                </Box>
              </Box>
            </Box>

            <Box sx={{
              display: 'flex',
              width: '20%',
              height: '100%',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: 12
            }}>
              <Box sx={{
                width: 72,
                height: 72,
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
                < Box component="img" src={plus} sx={{ width: 30, height: 30 }} />
              </Box>
              <Box>
                <Typography level='h1'>3</Typography>
              </Box>
              <Box sx={{
                width: 72,
                height: 72,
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
                < Box component="img" src={minus} sx={{ width: 30, height: 15 }} />
              </Box>
            </Box>

          </Box>

          {/* right */}
          <Box sx={{
            display: 'flex',
            height: '100%',
            width: '50%',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'start',

          }}>

            <Box sx={{
              display: 'flex',
              width: '20%',
              height: '100%',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: 12,
            }}>
              <Box sx={{
                width: 72,
                height: 72,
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
                < Box component="img" src={plus} sx={{ width: 30, height: 30 }} />
              </Box>
              <Box>
                <Typography level='h1'>4</Typography>
              </Box>
              <Box sx={{
                width: 72,
                height: 72,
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
                < Box component="img" src={minus} sx={{ width: 30, height: 15 }} />
              </Box>
            </Box>

            {/* Body */}
            <Box sx={{
              display: 'flex',
              position: 'relative',
              justifyContent: 'center',
              alignItems: 'center',
              width: '50%',
              height: 'auto%'
            }}>
              <Box component="img" src={bodyIconMirror} sx={{ width: '80%' }} />
              <Box sx={{
                width: 72,
                height: 72,
                borderRadius: "25%",
                display: "flex",
                position: 'absolute',
                top: 25,
                right: 90,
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
                < Box component="img" src={wind} sx={{ width: 50, height: 50 }} />
              </Box>
              <Box sx={{
                width: 72,
                height: 72,
                borderRadius: "25%",
                display: "flex",
                position: 'absolute',
                bottom: 40,
                left: 260,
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
                < Box component="img" src={wind} sx={{ width: 50, height: 50 }} />
              </Box>

              <Box sx={{
                width: 172,
                height: 72,
                display: "flex",
                position: 'absolute',
                right: 130,
                top: 259,
                borderRadius: 20,
                backdropFilter: "blur(4px) saturate(150%)",
                alignItems: "center",
                justifyContent: "space-evenly",
                boxShadow: `-8px -8px 16px rgba(255,255,255,0.8), 8px  8px 16px rgba(0,0,0,0.15)`,
              }}>

                <Box sx={{
                  width: '47%',
                  height: '100%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  "&:active": {
                    boxShadow: `inset 0 2px 4px rgba(0,0,0,0.4),
                                inset 0 -1px 2px rgba(255,255,255,0.05)`},
                  borderRadius: 20
                }}>
                  < Box component="img" src={warm} sx={{ width: 24, height: 24 }} />

                </Box>

                <Box sx={{
                  width: '17%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <Box sx={{
                    height: '100%',
                    width: '50%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 1
                  }}>
                    <Box sx={{ width: 10, height: 10, bgcolor: 'lightgray', borderRadius: '25%', mt: 1 }} />
                    <Box sx={{ width: 10, height: 10, bgcolor: 'lightgray', borderRadius: '25%' }} />
                    <Box sx={{ width: 10, height: 10, bgcolor: 'red', borderRadius: '25%', mb: 1 }} />
                  </Box>

                  <Box sx={{
                    height: '100%',
                    width: '50%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 1
                  }}>
                    <Box sx={{ width: 10, height: 10, bgcolor: 'lightgray', borderRadius: '25%', mt: 1 }} />
                    <Box sx={{ width: 10, height: 10, bgcolor: 'lightgray', borderRadius: '25%' }} />
                    <Box sx={{ width: 10, height: 10, bgcolor: 'lightgray', borderRadius: '25%', mb: 1 }} />
                  </Box>
                </Box>

                <Box sx={{
                  width: '47%',
                  height: '100%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  "&:active": {
                    boxShadow: `inset 0 2px 4px rgba(0,0,0,0.4),
                                inset 0 -1px 2px rgba(255,255,255,0.05)`},
                  borderRadius: 20
                }}>
                  < Box component="img" src={cold} sx={{ width: 24, height: 24 }} />
                </Box>
              </Box>
            </Box>


          </Box>

        </Box>
      )}
    </>
  );
}

export default Climate