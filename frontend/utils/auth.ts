export function getUserFromToken() {
  if (typeof window === "undefined") return null

  const token = localStorage.getItem("token")

  if (!token) return null

  try {
    const payload = JSON.parse(atob(token.split(".")[1]))
    return payload
  } catch {
    return null
  }
}

export function isAdmin() {
  const user = getUserFromToken()

  return (
    user?.role === "admin" ||
    user?.role === "superadmin"
  )
}