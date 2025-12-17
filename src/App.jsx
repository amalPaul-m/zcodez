import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './assets/components/Header/header'
import Home from './pages/Home/home'
import Solutions from './pages/solutions/solutions'
import Capabilities from './pages/Capabilities/capabilities'
import Careers from './pages/Careers/careers'
import Credo from './pages/Credo/credo'
import Contact from './pages/Contact/contact'
import './App.css'

const App = () => {

  return (
    <>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/solutions' element={<Solutions />} />
        <Route path='/capabilities' element={<Capabilities />} />
        <Route path='/careers' element={<Careers />} />
        <Route path='/credo' element={<Credo />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
