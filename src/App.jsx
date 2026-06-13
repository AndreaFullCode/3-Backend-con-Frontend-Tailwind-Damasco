import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './components/Hero'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Productos from './pages/Productos'

const App = () => {
  return (
   
   <BrowserRouter>
    <div className='app'>
   <Header/>
    <Routes>
      <Route path='/' element={<Hero/>} />
      <Route path='/inicio' element={<Hero/>} />
      <Route path='/productos' element={<Productos/>} />
    </Routes>
   
   <Footer/>
   </div>
   </BrowserRouter>
   
     
  )
}

export default App