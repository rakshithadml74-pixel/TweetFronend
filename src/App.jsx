import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Register from './assets/Pages/Register'
import Login from './assets/Pages/Login'
import Profile from './assets/Pages/Profile'
import Tweets from './assets/Pages/Tweets'
import CreateTweet from './assets/Pages/CreateTweet'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/tweets' element={<Tweets />} />
        <Route path='/create-tweet' element={<CreateTweet />} />


        </Routes>
      </BrowserRouter>
        
    </>
  )
}

export default App;
