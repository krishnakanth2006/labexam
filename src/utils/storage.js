const LS_KEYS = {
  USERS: 'vst_users',
  STOCKS: 'vst_stocks',
  CURRENT_USER: 'vst_current_user',
  HISTORY: 'vst_price_history',
}

export function lsGet(key, fallback = null) {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch (e) {
    return fallback
  }
}

export function lsSet(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function lsRemove(key) {
  localStorage.removeItem(key)
}

export function seedInitialData(defaultStocks) {
  // Seed users
  if (!lsGet(LS_KEYS.USERS)) {
    lsSet(LS_KEYS.USERS, [
      { username: 'admin', password: '123', role: 'admin' },
      { username: 'surya', password: '123', role: 'user', balance: 100000, portfolio: [] },
    ])
  }
  // Seed stocks
  if (!lsGet(LS_KEYS.STOCKS)) {
    const withIds = defaultStocks.map((s, i) => ({ id: i + 1, ...s }))
    lsSet(LS_KEYS.STOCKS, withIds)
  }
  if (!lsGet(LS_KEYS.HISTORY)) {
    lsSet(LS_KEYS.HISTORY, {})
  }
}

export function resetDatabase(defaultStocks) {
  lsRemove(LS_KEYS.USERS)
  lsRemove(LS_KEYS.STOCKS)
  lsRemove(LS_KEYS.CURRENT_USER)
  lsRemove(LS_KEYS.HISTORY)
  seedInitialData(defaultStocks)
}

export function getAllUsers() {
  return lsGet(LS_KEYS.USERS, [])
}

export function saveAllUsers(users) {
  lsSet(LS_KEYS.USERS, users)
}

export function getStocks() {
  return lsGet(LS_KEYS.STOCKS, [])
}

export function saveStocks(stocks) {
  lsSet(LS_KEYS.STOCKS, stocks)
}

export function getCurrentUser() {
  return lsGet(LS_KEYS.CURRENT_USER, null)
}

export function setCurrentUser(user) {
  if (user) lsSet(LS_KEYS.CURRENT_USER, user)
  else lsRemove(LS_KEYS.CURRENT_USER)
}

export function upsertUser(updatedUser) {
  const users = getAllUsers()
  const idx = users.findIndex(u => u.username === updatedUser.username)
  if (idx >= 0) users[idx] = updatedUser
  else users.push(updatedUser)
  saveAllUsers(users)
}

export function recordHistoryPoint(username, totalValue) {
  const history = lsGet(LS_KEYS.HISTORY, {})
  const arr = history[username] || []
  arr.push({ t: Date.now(), v: Number(totalValue.toFixed(2)) })
  history[username] = arr.slice(-100) // cap to last 100 points
  lsSet(LS_KEYS.HISTORY, history)
}

export function getHistory(username) {
  const history = lsGet(LS_KEYS.HISTORY, {})
  return history[username] || []
}

export { LS_KEYS }
