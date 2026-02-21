import React from 'react'
import '../Styles/HomePage.css'
import { Link } from 'react-router-dom'




const HomePage = () => {
  return (
    <main className="home-page">
      <div className="overlay-glow" aria-hidden="true"></div>

      <section className="hero-content">
        <p className="eyebrow">Secure Digital Election</p>
        <h1>Voting System Portal</h1>
        <p className="subtitle">
          Choose your action to continue. Register as a candidate or cast your vote in a
          fast and transparent way.
        </p>

        <div className="option-grid">
          <article className="option-card">
            <h2>Candidate Register</h2>
            <p>Join the election by creating your candidate profile and submitting details.</p>
            <Link to="/register-candidate">
              <button type="button" className="action-btn">
                Register Candidate
              </button>
            </Link>
          </article>

          <article className="option-card">
            <h2>Cast Vote</h2>
            <p>Participate in the election process and submit your vote securely.</p>
            <Link to="/cast-vote">
              <button type="button" className="action-btn">
                Cast Vote
              </button>
            </Link>
          </article>

          <article className="option-card">
            <h2>Admin Panel</h2>
            <p>Access the admin dashboard to monitor election activity and manage data.</p>
            <Link to="/admin-panel">
              <button type="button" className="action-btn">
                Go to Admin Panel
              </button>
            </Link>
          </article>
        </div>
      </section>
    </main>
  )
}

export default HomePage 