import React, { useContext, useMemo } from 'react'
import { AuthContext } from '../contexts/AuthContext.jsx'
import { StockContext } from '../contexts/StockContext.jsx'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts'
import { getHistory } from '../utils/storage.js'

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#84cc16', '#e11d48']

export default function Portfolio() {
  const { user } = useContext(AuthContext)
  const { stocks, calcPortfolioValue, calcTotalValue } = useContext(StockContext)

  const data = useMemo(() => {
    if (!user?.portfolio?.length) return []
    return user.portfolio.map((h, i) => {
      const s = stocks.find(x => x.symbol === h.symbol)
      const price = s ? s.price : 0
      return { name: h.symbol, value: Number((h.qty * price).toFixed(2)) }
    })
  }, [user, stocks])

  const history = getHistory(user?.username || '')
  const total = calcTotalValue(user || { balance: 0, portfolio: [] })
  const allocationEmpty = data.length === 0

  return (
    <div className="card">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <h2 className="text-lg font-semibold mb-2">Portfolio Allocation</h2>
          <div className="h-64">
            <ResponsiveContainer>
              {allocationEmpty ? (
                <div className="flex items-center justify-center h-full text-gray-500">No holdings yet</div>
              ) : (
                <PieChart>
                  <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-semibold mb-2">Total Value Over Time</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={history} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="t" tickFormatter={(t) => new Date(t).toLocaleTimeString()} minTickGap={20} />
                <YAxis domain={[0, 'auto']} />
                <Tooltip labelFormatter={(t) => new Date(t).toLocaleTimeString()} />
                <Line type="monotone" dataKey="v" stroke="#3b82f6" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="text-sm text-gray-500">Cash Balance</div>
          <div className="text-2xl font-semibold">₹ {user?.balance?.toFixed(2)}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Holdings Value</div>
          <div className="text-2xl font-semibold">₹ {calcPortfolioValue(user?.portfolio || []).toFixed(2)}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Total Value</div>
          <div className="text-2xl font-semibold">₹ {total.toFixed(2)}</div>
        </div>
      </div>
    </div>
  )
}
