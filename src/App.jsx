import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './assets/pages/Home'
import Contacts from './assets/pages/Contacts'
import About from './assets/pages/About'
import Projects from './assets/pages/Projects'
import PageNotFound from './assets/pages/PageNotFound'
import Footer from './assets/components/Footer'
 
import Header from './assets/components/Header'

function App() {


  return (
    <>
    <Header/>
  <Routes>
<Route path='/'element={<Home/>}/>
<Route path='/home'element={<Home/>}/>
<Route path='/contacts'element={<Contacts/>}/>
<Route path='/about'element={<About/>}/>
<Route path='/projects'element={<Projects/>}/>
<Route path='*'element={<PageNotFound/>}/>

  </Routes>
  <Footer/>
    </>
  )
}

export default App
