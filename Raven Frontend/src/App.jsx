import React from 'react'
import Dashboard from './Pages/Dashboard'
import { Route,Routes,BrowserRouter } from 'react-router-dom'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Favourite from './Pages/Favourite'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/favourite' element={<Favourite/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
