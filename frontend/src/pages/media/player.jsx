import { Box } from "@mui/joy";
import PlayerControls from "../../components/media/playerControls";
import Playlist from "../../components/media/playlist";
import usePageDetectStore from '../../store/usePagedetectStore';
import { useEffect } from 'react';

const Player = () => {
  const pageIs = usePageDetectStore((s) => s.pageIs);
  const setPageIs = usePageDetectStore((s) => s.setPageIs);

  useEffect(() => {
    setPageIs("player");
  }, [setPageIs]);
  return (
    <Box
      sx={{
        width: '100vw',
        height: "100%",
        overflow: "hidden",
        bgcolor: "#e6e6e6d8",
        display: "flex",
        alignItems: "center",
        pb: 17,
        boxSizing: 'border-box',
        // gap: 5
      }}
    >
      <PlayerControls />

      <Playlist />


    </Box>
  );
};

export default Player;