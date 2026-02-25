import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { logout } from '../services/supabase'
import './Navbar.css'

function Navbar({ user, isAdmin }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    window.location.href = '/login'
  }

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <div className="navbar-brand">
          <Link to="/" className="logo">
            <h1>الناهي</h1>
          </Link>
        </div>

        <button 
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
          <Link to="/" className="nav-link">الرئيسية</Link>
          <Link to="/products" className="nav-link">المنتجات</Link>
          <Link to="/cart" className="nav-link cart-link">
            <span>🛒</span> السلة
          </Link>
          
          {isAdmin && (
            <Link to="/dashboard" className="nav-link admin-link">
              لوحة التحكم
            </Link>
          )}

          <div className="navbar-user">
            <span className="user-info">مرحباً {user?.full_name}</span>
            <button onClick={handleLogout} className="logout-btn">
              تسجيل الخروج
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
