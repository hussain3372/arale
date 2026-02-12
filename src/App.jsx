// import './App.css'
// import { useState } from 'react'
// import Navbar from './components/layout/Navbar'
// import './index.css'
// import Sidebar from './components/layout/Sidebar'
// import Home from './components/pages/Home'
// import Footer from './components/layout/Footer'
// import { BrowserRouter } from 'react-router-dom'
// import { Routes } from 'react-router-dom'
// import { Route } from 'react-router-dom'
// import { useLocation } from 'react-router-dom'
// import Solutions from './components/pages/Solutions'
// import Intelligence from './components/pages/Intelligence'
// import Pricing from './components/pages/Pricing'
// import Security from './components/pages/Security'

// function App() {
// // this is the state for the managing the navbar and the sidebar 
// const [isSidebarOpen, setIsSidebarOpen] = useState(false);
// // this is for the detecting the location of the home page to set the header
// const location = useLocation();

// const isHomePage = location.pathname === "/"
//   return (
//     <>
    
// <BrowserRouter>
//      <div style={{ fontFamily: "'Instrument Sans', sans-serif" }}>
//       <Navbar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen}  transparent={isHomePage}/>
//       <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
//       <Routes>
//         <Route path='/' element={<Home />}   />
//         <Route path='/solutions' element={<Solutions />}   />
//         <Route path='/intelligence' element={<Intelligence />}   />
//         <Route path='/security' element={<Security />}   />
//         <Route path='/pricing' element={<Pricing />}   />
//       </Routes>
//      <Footer />
//      </div>
//     </BrowserRouter>
//     </>
//   )
// }

// export default App

import './App.css'
import { useState } from 'react'
import Navbar from './components/layout/Navbar'
import './index.css'
import Sidebar from './components/layout/Sidebar'
import Home from './components/pages/Home'
import Footer from './components/layout/Footer'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Solutions from './components/pages/Solutions'
import Intelligence from './components/pages/Intelligence'
import Pricing from './components/pages/Pricing'
import Security from './components/pages/Security'

function AppContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const location = useLocation()
  const isHomePage = location.pathname === "/"

  return (
    <div style={{ fontFamily: "'Instrument Sans', sans-serif" }}>
      <Navbar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        transparent={isHomePage}
      />

      <Sidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/solutions' element={<Solutions />} />
        <Route path='/intelligence' element={<Intelligence />} />
        <Route path='/security' element={<Security />} />
        <Route path='/pricing' element={<Pricing />} />
      </Routes>

      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App

