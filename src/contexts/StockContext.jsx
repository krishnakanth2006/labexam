import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { AuthContext } from './AuthContext.jsx'
import { getAllUsers, getHistory, getStocks, recordHistoryPoint, saveAllUsers, saveStocks, upsertUser, setCurrentUser } from '../utils/storage.js'
import stocksSeed from '../data/stocks.json'

export const StockContext = createContext(null)

function randomWalk(price) {
  const drift = 0.001 // small upward drift
  const vol = 0.01 // 1% volatility per tick
  const rnd = (Math.random() - 0.5) * 2 * vol
  let next = price * (1 + drift + rnd)
  if (next < 1) next = 1
  return Number(next.toFixed(2))
}

export function StockProvider({ children }) {
  const { user, setUser } = useContext(AuthContext)
  const [stocks, setStocks] = useState(() => getStocks())
  const timerRef = useRef(null)

  // price simulation
  useEffect(() => {
    // If empty (first load), seed from json via AuthProvider's seedInitialData
    if (!stocks || stocks.length === 0) {
      setStocks(getStocks())
    }
  }, [])

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setStocks(prev => {
        const updated = (prev && prev.length ? prev : getStocks()).map(s => ({
          ...s,
          price: randomWalk(s.price),
        }))
        saveStocks(updated)

        // update history for all users for leaderboard/graphs
        const users = getAllUsers()
        users.forEach(u => {
          const value = calcTotalValue(u, updated)
          recordHistoryPoint(u.username, value)
        })
        return updated
      })
    }, 4000)
    return () => clearInterval(timerRef.current)
  }, [])

  const calcPortfolioValue = (portfolio, currentStocks) => {
    return portfolio.reduce((sum, h) => {
      const s = currentStocks.find(cs => cs.symbol === h.symbol)
      const price = s ? s.price : 0
      return sum + h.qty * price
    }, 0)
  }

  const calcTotalValue = (u, currentStocks) => {
    return u.balance + calcPortfolioValue(u.portfolio || [], currentStocks)
  }

  const buyStock = (symbol, qty) => {
    if (!user) return { ok: false, message: 'Not logged in' }
    const s = stocks.find(s => s.symbol === symbol)
    if (!s) return { ok: false, message: 'Stock not found' }
    qty = Number(qty)
    if (!Number.isFinite(qty) || qty <= 0) return { ok: false, message: 'Invalid quantity' }
    const cost = s.price * qty
    if (user.balance < cost) return { ok: false, message: 'Insufficient balance' }

    const newUser = { ...user }
    newUser.balance = Number((newUser.balance - cost).toFixed(2))
    const p = [...(newUser.portfolio || [])]
    const idx = p.findIndex(h => h.symbol === symbol)
    if (idx >= 0) {
      const h = p[idx]
      const totalQty = h.qty + qty
      const newAvg = (h.avgPrice * h.qty + s.price * qty) / totalQty
      p[idx] = { ...h, qty: totalQty, avgPrice: Number(newAvg.toFixed(2)) }
    } else {
      p.push({ symbol, qty, avgPrice: s.price })
    }
    newUser.portfolio = p

    setUser(newUser)
    upsertUser(newUser)
    setCurrentUser(newUser)
    return { ok: true }
  }

  const sellStock = (symbol, qty) => {
    if (!user) return { ok: false, message: 'Not logged in' }
    const s = stocks.find(s => s.symbol === symbol)
    if (!s) return { ok: false, message: 'Stock not found' }
    qty = Number(qty)
    if (!Number.isFinite(qty) || qty <= 0) return { ok: false, message: 'Invalid quantity' }

    const newUser = { ...user }
    const p = [...(newUser.portfolio || [])]
    const idx = p.findIndex(h => h.symbol === symbol)
    if (idx < 0 || p[idx].qty < qty) return { ok: false, message: 'Not enough shares' }

    const proceeds = s.price * qty
    newUser.balance = Number((newUser.balance + proceeds).toFixed(2))
    const newQty = p[idx].qty - qty
    if (newQty === 0) p.splice(idx, 1)
    else p[idx] = { ...p[idx], qty: newQty }

    newUser.portfolio = p
    setUser(newUser)
    upsertUser(newUser)
    setCurrentUser(newUser)
    return { ok: true }
  }

  const addStock = (symbol, name, price) => {
    symbol = String(symbol || '').toUpperCase().trim()
    name = String(name || '').trim()
    price = Number(price)
    if (!symbol || !name || !Number.isFinite(price) || price <= 0) {
      return { ok: false, message: 'Invalid inputs' }
    }
    if (stocks.some(s => s.symbol === symbol)) {
      return { ok: false, message: 'Symbol already exists' }
    }
    const newStock = { id: Date.now(), symbol, name, price: Number(price.toFixed(2)) }
    const updated = [...stocks, newStock]
    setStocks(updated)
    saveStocks(updated)
    return { ok: true }
  }

  const removeStock = (symbol) => {
    const updated = stocks.filter(s => s.symbol !== symbol)
    setStocks(updated)
    saveStocks(updated)
    return { ok: true }
  }

  const value = useMemo(() => ({
    stocks,
    buyStock,
    sellStock,
    addStock,
    removeStock,
    calcPortfolioValue: (portfolio) => calcPortfolioValue(portfolio, stocks),
    calcTotalValue: (u) => calcTotalValue(u, stocks),
    getHistory,
  }), [stocks, user])

  return (
    <StockContext.Provider value={value}>{children}</StockContext.Provider>
  )
}
