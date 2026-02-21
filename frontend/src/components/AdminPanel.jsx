import { useEffect, useState } from 'react'
import '../Styles/AdminPanel.css'
const backendUrl = import.meta.env.VITE_BACKEND_URL;
const AdminPanel = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [candidates, setCandidates] = useState([]);

  const ADMIN_USERNAME = 'a'
  const ADMIN_PASSWORD = 'a'
  

  useEffect(() => {
    const savedLogin = localStorage.getItem('adminLoggedIn')
    if (savedLogin === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const response = await fetch(`${backendUrl}/admin/getCandidates`)
        const data = await response.json()
        setCandidates(data)
      } catch (err) {
        console.error('Error fetching candidates:', err)
      }
    }

    fetchCandidates()
  }, [])

  const handleLogin = (e) => {
    e.preventDefault()

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      setError('')
      localStorage.setItem('adminLoggedIn', 'true')
      return
    }

    setError('Invalid username or password')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUsername('')
    setPassword('')
    setError('')
    localStorage.removeItem('adminLoggedIn')
  }

  const showResult = () => {
    alert('Election results will be displayed here.')
  }

  return (
    <main className="admin-page">
      {!isAuthenticated ? (
        <form className="admin-card" onSubmit={handleLogin}>
          <h2>Admin Login</h2>

          <div className="admin-field">
            <label htmlFor="admin-username">Username</label>
            <input
              id="admin-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="admin-field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="admin-error">{error}</p>}

          <button type="submit" className="admin-btn">Login</button>
        </form>
      ) : (
        <section className="admin-card admin-card--wide">
          <div className="admin-header-row">
            <h2>Admin Dashboard</h2>
            <button type='button' className="admin-btn" onClick={showResult}>Show Results</button>
            <button type="button" className="admin-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>

          <p className="admin-panel-text">Demo election details</p>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Symbol</th>
                  <th>Vote</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map((candidate) => (
                  <tr key={candidate._id}>
                    <td>{candidate.candidateName}</td>
                    <td>{candidate.partySymbol}</td>
                    <td>{candidate.vote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>
  )
}

export default AdminPanel