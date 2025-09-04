import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './assets/components/pages/Home'
import Game from './assets/components/pages/Game'
import GameOver from './assets/components/pages/GameOver'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/game" element={<Game/>}/>
        <Route path="/gameover" element={<GameOver/>}/>    
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
