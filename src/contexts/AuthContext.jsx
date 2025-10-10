import React, { createContext, useEffect, useMemo, useState } from 'react'
import { getAllUsers, getCurrentUser, lsGet, lsSet, seedInitialData, setCurrentUser, upsertUser } from '../utils/storage.js'
import stocksSeed from '../data/stocks.json'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    seedInitialData(stocksSeed)
    const cu = getCurrentUser()
    if (cu) setUser(cu)
  }, [])

  const login = (username, password) => {
    const users = getAllUsers()
    const u = users.find(u => u.username === username && u.password === password)
    if (!u) return { ok: false, message: 'Invalid credentials' }
    setUser(u)
    setCurrentUser(u)
    return { ok: true }
  }

  const register = (username, password) => {
    const users = getAllUsers()
    if (users.some(u => u.username === username)) {
      return { ok: false, message: 'Username already exists' }
    }
    const newUser = { username, password, role: 'user', balance: 100000, portfolio: [] }
    upsertUser(newUser)
    setUser(newUser)
    setCurrentUser(newUser)
    return { ok: true }
  }

  const logout = () => {
    setUser(null)
    setCurrentUser(null)
  }

  const value = useMemo(() => ({ user, setUser, login, register, logout }), [user])

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  )
}
