import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Signup from './components/Signup'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Welcome from './components/Welcome'
import Quiz from './components/Quiz'
import HtmlQuiz from './components/HtmlQuiz'
import CssQuiz from './components/CssQuiz'
import JsQuiz from './components/JsQuiz'
import ReactQuiz from './components/ReactQuiz'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Contact from './components/Contact'
import ProtectedRoute from './components/ProtectedRoute '
import AboutUs from './components/AboutUs'
import DashBoardPage from './components/DashBoardPage'
import AdminLogin from './components/AdminLogin'
import AdminPage from './components/AdminPage'
import AdminSignup from './components/AdminSignup'

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/Signup" element={<Signup />} />
          <Route path="/Login" element={<Login />} />

          <Route path="/Dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/Home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/AboutUs" element={<ProtectedRoute><AboutUs /></ProtectedRoute>} />
          <Route path="/Quiz" element={<ProtectedRoute><Quiz /></ProtectedRoute>} />
          <Route path="/HtmlQuiz" element={<ProtectedRoute><HtmlQuiz /></ProtectedRoute>} />
          <Route path="/CssQuiz" element={<ProtectedRoute><CssQuiz /></ProtectedRoute>} />
          <Route path="/JsQuiz" element={<ProtectedRoute><JsQuiz /></ProtectedRoute>} />
          <Route path="/ReactQuiz" element={<ProtectedRoute><ReactQuiz /></ProtectedRoute>} />
          <Route path="/Contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
          <Route path="/DashBoardPage" element={<DashBoardPage />} />
          <Route path="/AdminSignup" element={<AdminSignup />} />
          <Route path="/AdminLogin" element={<AdminLogin />} />
          <Route path="/AdminPage" element={<AdminPage />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
