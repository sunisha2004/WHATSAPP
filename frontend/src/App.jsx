import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Signup from './Components/Signup/Signup'
import Signin from './Components/Signin/Signin'
import Home from './Components/Home/Home'
import Profile from './Components/Profile/Profile'
import Nav from './Components/Nav/Nav'
import Listpeople from './Components/Listpeople/Listpeople'
function App() {
  return (
    <>
  <BrowserRouter>
  <Nav/>
  <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/signup' element={<Signup/>}/>
     <Route path='/signin' element={<Signin/>}/>
       <Route path='/profile' element={<Profile/>}/>
      <Route path='/listpeople' element={<Listpeople/>}/>
  </Routes>
  </BrowserRouter>
    </>
  )
}

export default App