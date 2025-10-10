import React, { useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AuthContext } from '../contexts/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useContext(AuthContext)
  const location = useLocation()
  return (
    <nav className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold">VST</Link>
        <div className="flex items-center gap-2">
          {user?.role === 'admin' && (
            <Link to="/admin" className={`btn btn-secondary ${location.pathname === '/admin' ? 'ring-2 ring-blue-500' : ''}`}>Admin</Link>
          )}
          {!user && (
            <>
              <Link to="/login" className="btn btn-secondary">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          )}
          {user && (
            <>
              <span className="text-sm text-gray-600 hidden sm:block">Hi, {user.username} ({user.role})</span>
              <button onClick={logout} className="btn btn-primary">Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
