import { useState } from 'react'
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom'
import Home from './Home'
import Navbar from './Navbar'
import Login from './Login'
import Register from './Register'
import Payment from './Payment'
import './App.css'

function AuthRequired() {
  return (
    <main className="checkout-page">
      <section className="form-card auth-choice-card">
        <p className="eyebrow">Booking login required</p>
        <h2>Login or register to book this car</h2>
        <p className="form-subtitle">
          Please sign in first so we can save your booking and continue to payment.
        </p>

        <div className="auth-choice-actions">
          <Link to="/login" className="btn btn-primary app-btn">
            Login
          </Link>
          <Link to="/register" className="btn btn-primary app-btn">
            Register
          </Link>
        </div>
      </section>
    </main>
  )
}

function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('moveOnUser')) || null } catch { return null }
  })
  const isLoggedIn = !!user

  const handleAuthSuccess = (loggedInUser) => {
    localStorage.setItem('moveOnUser', JSON.stringify(loggedInUser))
    setUser(loggedInUser)
  }

  const handleLogout = () => {
    localStorage.removeItem('moveOnUser')
    setUser(null)
  }

  return (
    <BrowserRouter>
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login onLogin={handleAuthSuccess} />} />
        <Route
          path="/register"
          element={<Register onRegister={handleAuthSuccess} />}
        />
        <Route
          path="/payment"
          element={isLoggedIn ? <Payment user={user} /> : <AuthRequired />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
