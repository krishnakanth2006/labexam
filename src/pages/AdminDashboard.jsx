import React, { useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext.jsx'
import AdminPanel from '../components/AdminPanel.jsx'

export default function AdminDashboard() {
  const { user } = useContext(AuthContext)
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <div className="text-sm text-gray-600">Logged in as: <span className="font-semibold">{user?.username}</span></div>
      </div>
      <AdminPanel />
    </div>
  )
}
