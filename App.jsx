import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { initSupabase, getCurrentUser } from './services/supabase'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './pages/Login'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Dashboard from './pages/Dashboard'
import AdminSettings from './pages/AdminSettings'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const getUser = async () => {
      try {
        await initSupabase()
        const currentUser = await getCurrentUser()
        setUser(currentUser)
        setIsAdmin(currentUser?.role === 'admin')
      } catch (error) {
        console.error('Error checking user:', error)
      } finally {
        setLoading(false)
      }
    }

    getUser()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
      </div>
    )
  }

  return (
    <Router>
      {user && <Navbar user={user} isAdmin={isAdmin} />}
      <main className="min-h-screen bg-white">
        <Routes>
          {!user ? (
            <>
              <Route path="/login" element={<Login setUser={setUser} setIsAdmin={setIsAdmin} />} />
              <Route path="*" element={<Navigate to="/login" />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              {isAdmin && (
                <>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/admin/settings" element={<AdminSettings />} />
                </>
              )}
              <Route path="*" element={<Navigate to="/" />} />
            </>
          )}
        </Routes>
      </main>
      {user && <Footer />}
    </Router>
  )
}

export default App
