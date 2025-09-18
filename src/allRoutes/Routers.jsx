import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import SearchPage from '../components/SearchPage'
import CaptionEditor from '../components/CaptionEditor'
import ShapeControls from '../components/ShapeControls'
import TextControls from '../components/TextControls'

const Routers = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/search' element={<SearchPage />} />
      <Route path='/caption' element={<CaptionEditor />} />
      <Route path='/shape' element={<ShapeControls />} />
      <Route path='/text' element={<TextControls/>} />
      
    </Routes>
  )
}

export default Routers