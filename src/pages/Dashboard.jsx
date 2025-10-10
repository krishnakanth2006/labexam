import React, { useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext.jsx'
import StockList from '../components/StockList.jsx'
import Portfolio from '../components/Portfolio.jsx'
import Leaderboard from '../components/Leaderboard.jsx'

export default function Dashboard() {
  const { user } = useContext(AuthContext)
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="text-sm text-gray-600">Balance: <span className="font-semibold">₹ {user?.balance?.toFixed(2)}</span></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <StockList />
          <Portfolio />
        </div>
        <div className="lg:col-span-1">
          <Leaderboard />
        </div>
      </div>
    </div>
  )
}
