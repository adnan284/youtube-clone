import Navbar from "./components/navbar/Navbar"
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import Video from './pages/video/Video'
import { useState } from "react"


const App = function () {

  const [sidebar, setSidebar] = useState(true)

  return (
    <>
      <Navbar setSidebar={setSidebar} />
      <Routes>
        <Route path="/" element={<Home sidebar={sidebar} />} />
        <Route path="/video/:categoryId/:videoId" element={<Video />} />
      </Routes>
    </>
  )
}

export default App
