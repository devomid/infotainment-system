import { Box } from '@mui/joy'
import './App.css'
import Bar from './components/statusBar/bar'
import bg from '../src/assets/bg.jpg'
import Home from './pages/home/home'
import QuickControlButton from './components/carControls/quickControlBtn'
import QuickControlModal from './components/carControls/quickControlModal';
import Navigation from './pages/navigation/navigation'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Camera from './pages/camera/camera'
import Vehicle from './pages/vehicle/vehicle'
import BottomBar from './components/bottomBar/BottomBar'
import SnackbarHost from './providers/snakbarHost'
import ScreenFxHost from './providers/screenFxHost'
import Media from './pages/media/media'
import Climate from './pages/climate/Climate'

function App() {


  return (
    <BrowserRouter>
      <Box sx={{ height: '100vh', display: 'grid', gridTemplateRows: 'auto 1fr auto', backgroundImage: `url(${bg})`, backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundSize: 'cover' }}>
        <ScreenFxHost/>
        <Bar />
        <QuickControlButton />
        <QuickControlModal />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/nav' element={<Navigation />} />
          <Route path='/med' element={<Media />} />
          <Route path='/cam' element={<Camera />} />
          <Route path='/vc' element={<Vehicle />} />
          <Route path='/climate' element={<Climate />} />
        </Routes>
        <BottomBar />
        <SnackbarHost/>
      </Box>
    </BrowserRouter>
  )
}

export default App
