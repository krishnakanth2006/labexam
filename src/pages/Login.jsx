import React, { useContext, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { AuthContext } from '../contexts/AuthContext.jsx'

export default function Login() {
  const { login } = useContext(AuthContext)
  const [form, setForm] = useState({ username: '', password: '' })
  const [err, setErr] = useState('')
  const navigate = useNavigate()

  const onSubmit = (e) => {
    e.preventDefault()
    const res = login(form.username, form.password)
    if (!res.ok) setErr(res.message)
    else navigate('/')
  }

  return (
    <div className="max-w-md mx-auto mt-10 card">
      <h1 className="text-xl font-semibold mb-4">Login</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <div className="label">Username</div>
          <input className="input" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} />
        </div>
        <div>
          <div className="label">Password</div>
          <input type="password" className="input" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        </div>
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button className="btn btn-primary w-full" type="submit">Login</button>
      </form>
      <div className="text-sm text-gray-600 mt-3">No account? <Link to="/register" className="text-blue-600">Register</Link></div>
    </div>
  )
}
