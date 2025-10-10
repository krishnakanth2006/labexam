import React, { useContext, useMemo, useState } from 'react'
import { AuthContext } from '../contexts/AuthContext.jsx'
import { StockContext } from '../contexts/StockContext.jsx'
import { getAllUsers, resetDatabase } from '../utils/storage.js'
import stocksSeed from '../data/stocks.json'

export default function AdminPanel() {
  const { user } = useContext(AuthContext)
  const { stocks, addStock, removeStock } = useContext(StockContext)
  const [form, setForm] = useState({ symbol: '', name: '', price: '' })
  const [msg, setMsg] = useState('')

  const users = useMemo(() => getAllUsers(), [stocks])

  const onAdd = () => {
    const { symbol, name, price } = form
    const res = addStock(symbol, name, price)
    setMsg(res.ok ? 'Stock added' : res.message)
    if (res.ok) setForm({ symbol: '', name: '', price: '' })
  }

  const onReset = () => {
    resetDatabase(stocksSeed)
    setMsg('Database reset. Reload the page if needed.')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="card">
        <h2 className="text-lg font-semibold mb-2">All Users</h2>
        <ul className="space-y-2 max-h-80 overflow-auto">
          {users.map(u => (
            <li key={u.username} className="flex items-center justify-between border-b last:border-0 pb-2">
              <div>
                <div className="font-medium">{u.username} <span className="text-xs text-gray-500">({u.role})</span></div>
                {u.role !== 'admin' && (
                  <div className="text-xs text-gray-600">Bal: ₹ {u.balance?.toFixed(2)} | Holdings: {u.portfolio?.length || 0}</div>
                )}
              </div>
            </li>
          ))}
          {users.length === 0 && <li className="text-gray-500">No users</li>}
        </ul>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold mb-2">Stocks</h2>
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-2">
            <input className="input" placeholder="Symbol" value={form.symbol} onChange={e => setForm({ ...form, symbol: e.target.value })} />
            <input className="input" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            <input type="number" className="input" placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
          </div>
          <div className="flex gap-2">
            <button className="btn btn-primary" onClick={onAdd}>Add Stock</button>
            <button className="btn btn-secondary" onClick={onReset}>Reset Database</button>
          </div>
          {msg && <div className="text-sm text-green-600">{msg}</div>}
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="py-2">Symbol</th>
                  <th className="py-2">Name</th>
                  <th className="py-2">Price</th>
                  <th className="py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {stocks.map(s => (
                  <tr key={s.symbol} className="border-b last:border-0">
                    <td className="py-2">{s.symbol}</td>
                    <td className="py-2">{s.name}</td>
                    <td className="py-2">₹ {s.price.toFixed(2)}</td>
                    <td className="py-2">
                      <button className="btn btn-secondary" onClick={() => removeStock(s.symbol)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
