import nav from '../assets/nav.png'
import media from '../assets/media.png'
import camera from '../assets/camera.png'
import vehicle from '../assets/vehicle.png'
import climate from '../assets/climate.png'
import comm from '../assets/comm.png'
import widget from '../assets/widget.png'
import drive from '../assets/steeringWheel.png'

import Navigation from '../pages/navigation/navigation'
import Player from '../pages/media/player'
import Camera from '../pages/camera/camera'
import Vehicle from '../pages/vehicle/vehicle'
import Climate from '../pages/climate/Climate'
import Communications from '../pages/communications/Communications'
import Widgets from '../pages/widgets/Widgets'
import Drive from '../pages/drive/Drive'

export const desktopRegistry = [
    {
        id: 1,
        title: 'Navigation',
        icon: nav,
        shadowColor: 'rgb(121, 201, 62)',
        path: 'nav',
        component: Navigation,
    },
    {
        id: 2,
        title: 'Media',
        icon: media,
        shadowColor: 'rgb(248, 0, 240)',
        path: 'med',
        component: Player,
    },
    {
        id: 3,
        title: 'Climate',
        icon: climate,
        shadowColor: 'rgb(253, 197, 47)',
        path: 'climate',
        component: Climate,
    },
    {
        id: 4,
        title: 'Communications',
        icon: comm,
        shadowColor: 'rgb(253, 197, 47)',
        path: 'comm',
        component: Communications,
    },
    {
        id: 5,
        title: 'Camera',
        icon: camera,
        shadowColor: 'rgb(90, 195, 255)',
        path: 'cam',
        component: Camera,
    },
    {
        id: 6,
        title: 'Vehicle',
        icon: vehicle,
        shadowColor: 'rgb(253, 197, 47)',
        path: 'vc',
        component: Vehicle,
    },
    {
        id: 7,
        title: 'Widgets',
        icon: widget,
        shadowColor: 'rgb(253, 197, 47)',
        path: 'widgets',
        component: Widgets,
    },
    {
        id: 8,
        title: 'Drive',
        icon: drive,
        shadowColor: 'rgb(253, 197, 47)',
        path: 'drive',
        component: Drive,
    },
]