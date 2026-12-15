import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Home } from './Home'
import { Nav } from './Navbar'
import { Showroom } from './VirtualShowroom'
import { Tcare } from './Tcare'
import { UsedCars } from './UsedCars'
import { Mobility } from './Mobility'
import { DrumTao } from './Drum'
import { ContactUs } from './ContactUs'

function App() {
  return (
    <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path='/' element=<><Home /></> />
          <Route path='/virtual-showroom' element=<><Showroom /></> />
          <Route path='/t-care' element=<><Tcare /> </> />
          <Route path='/used-cars' element=<><UsedCars /> </> />
          <Route path='/mobility' element=<><Mobility /> </> />
          <Route path='/drumtao' element=<><DrumTao /> </> />
          <Route path='/contact-us' element=<><ContactUs /> </> />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
