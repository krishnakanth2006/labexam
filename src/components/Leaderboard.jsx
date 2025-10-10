import React, { useContext, useMemo } from 'react'
import { getAllUsers } from '../utils/storage.js'
import { StockContext } from '../contexts/StockContext.jsx'

export default function Leaderboard() {
  const { calcTotalValue } = useContext(StockContext)

  const rows = useMemo(() => {
    const users = getAllUsers().filter(u => u.role !== 'admin')
    return users
      .map(u => ({ username: u.username, total: Number(calcTotalValue(u).toFixed(2)) }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 10)
  }, [calcTotalValue])

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-4">Leaderboard</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">Rank</th>
              <th className="py-2">User</th>
              <th className="py-2">Total Value (₹)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.username} className="border-b last:border-0">
                <td className="py-2">{i + 1}</td>
                <td className="py-2 font-medium">{r.username}</td>
                <td className="py-2">{r.total.toLocaleString('en-IN')}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={3} className="py-4 text-center text-gray-500">No users yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
