import React from 'react'
import NavbarCom from './assets/components/NavbarCom'
import Home from './assets/components/Home'
import About from './assets/components/About'
import Skills from './assets/components/Skills'
import Projects from './assets/components/Projects'
import Contact from './assets/components/Contact'
import './bootstrap.min.css'
import './App.css'


function App() {
  return (
    <>
     <NavbarCom/>
     <Home/>
     <Skills/>
     <Projects/>
     <Contact/>
    </>
  )
}

export default App