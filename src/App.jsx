import React from 'react'

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Login from './Pages/Login';
import About from './Pages/About';
import Single from './Pages/Single';
import Register from './Pages/Register';
import SinglePost from './Pages/SinglePost';
import Service from './Pages/Service';
import Write from './Pages/Write';

const App = () => {
  return (
    <>
     

<Router>
  <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/single' element={<Single/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/post' element={<SinglePost/>}/>
      <Route path='/service' element={<Service/>}/>
      <Route path='/write' element={<Write/>}/>
      
  </Routes>
</Router>

      
    </>
  )
}

export default App
