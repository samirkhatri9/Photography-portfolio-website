
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Portfolio from './pages/Portfolio'
import Experience from './pages/Experience'

function App() {


  return (
    <>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/experience' element={<Experience/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/portfolio' element={<Portfolio/>}/>
        </Routes>
    </>
  )
}

export default App
