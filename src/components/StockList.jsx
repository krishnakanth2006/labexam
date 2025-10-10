import React, { useContext, useState } from 'react'
import { StockContext } from '../contexts/StockContext.jsx'

export default function StockList() {
  const { stocks, buyStock, sellStock } = useContext(StockContext)
  const [quantities, setQuantities] = useState({})
  const [messages, setMessages] = useState({}) // { [symbol]: { type: 'ok'|'err', text: string } }

  const setQty = (symbol, v) => setQuantities(q => ({ ...q, [symbol]: v }))

  const isValidQty = (v) => {
    const n = Number(v)
    return Number.isFinite(n) && n > 0
  }

  const handleBuy = async (symbol) => {
    const qty = quantities[symbol]
    if (!isValidQty(qty)) {
      setMessages(m => ({ ...m, [symbol]: { type: 'err', text: 'Enter a valid quantity' } }))
      return
    }
    const res = buyStock(symbol, qty)
    if (res.ok) {
      setMessages(m => ({ ...m, [symbol]: { type: 'ok', text: 'Bought successfully' } }))
      setQuantities(q => ({ ...q, [symbol]: '' }))
    } else {
      setMessages(m => ({ ...m, [symbol]: { type: 'err', text: res.message || 'Failed to buy' } }))
    }
  }

  const handleSell = async (symbol) => {
    const qty = quantities[symbol]
    if (!isValidQty(qty)) {
      setMessages(m => ({ ...m, [symbol]: { type: 'err', text: 'Enter a valid quantity' } }))
      return
    }
    const res = sellStock(symbol, qty)
    if (res.ok) {
      setMessages(m => ({ ...m, [symbol]: { type: 'ok', text: 'Sold successfully' } }))
      setQuantities(q => ({ ...q, [symbol]: '' }))
    } else {
      setMessages(m => ({ ...m, [symbol]: { type: 'err', text: res.message || 'Failed to sell' } }))
    }
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-4">Stocks</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">Symbol</th>
              <th className="py-2">Name</th>
              <th className="py-2">Price (₹)</th>
              <th className="py-2 w-40">Qty</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map(s => (
              <tr key={s.symbol} className="border-b last:border-0">
                <td className="py-2 font-medium">{s.symbol}</td>
                <td className="py-2">{s.name}</td>
                <td className="py-2">{s.price.toFixed(2)}</td>
                <td className="py-2">
                  <input
                    type="number"
                    className="input"
                    min="1"
                    step="1"
                    value={quantities[s.symbol] || ''}
                    onChange={e => setQty(s.symbol, e.target.value)}
                    placeholder="Qty"
                  />
                </td>
                <td className="py-2">
                  <div className="flex gap-2">
                    <button
                      className="btn btn-primary"
                      onClick={() => handleBuy(s.symbol)}
                      disabled={!isValidQty(quantities[s.symbol])}
                    >Buy</button>
                    <button
                      className="btn btn-secondary"
                      onClick={() => handleSell(s.symbol)}
                      disabled={!isValidQty(quantities[s.symbol])}
                    >Sell</button>
                  </div>
                  {messages[s.symbol] && (
                    <div className={`text-xs mt-1 ${messages[s.symbol].type === 'ok' ? 'text-green-600' : 'text-red-600'}`}>
                      {messages[s.symbol].text}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
