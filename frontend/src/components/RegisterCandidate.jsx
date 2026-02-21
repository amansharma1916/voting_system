import React from 'react'
import '../Styles/RegisterCandidate.css'
import { useState } from 'react'
const backendUrl = import.meta.env.VITE_BACKEND_URL;
const RegisterCandidate = () => {

    const [formData, setFormData] = useState({
        candidateName: '',
        partySymbol: '',
    })

    

    const handleSubmit = async(e) => {
      e.preventDefault()
      console.log('Candidate Registered:', formData)

      try {
        const response = await fetch(`${backendUrl}/registerCandidate`, {
          method: 'POST',
          headers: {
            'content-type': 'application/json'
        },
        body : JSON.stringify(formData)
        })
        if(response.ok){
          console.log('Candidate registration successful')
        }

      } catch (error) {
        console.error('Error registering candidate:', error)
      }
      
      
      
    }

  return (

    <main className="register-page">

      <div className="register-glow" aria-hidden="true"></div>

      <section className="register-wrapper">
        <p className="register-eyebrow">Candidate Enrollment</p>
        <h1>Register Candidate</h1>
        <p className="register-subtitle">
          Enter your details to participate in the election process.
        </p>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="candidateName">Candidate Name</label>
            <input
              id="candidateName"
              name="candidateName"
              type="text"
              placeholder="Enter candidate full name"
              value={formData.candidateName}
              onChange={(e) => setFormData({...formData, candidateName: e.target.value})}
              required
            />
          </div>

          <div className="field-group">
            <label htmlFor="partySymbol">Party Symbol</label>
            <input
              id="partySymbol"
              name="partySymbol"
              type="text"
              placeholder="Enter party symbol"
              value={formData.partySymbol}
              onChange={(e) => setFormData({...formData, partySymbol: e.target.value})}
              required
            />
          </div>

          <button type="submit" className="register-btn">
            Submit Registration
          </button>
        </form>
      </section>
    </main>
  )
}

export default RegisterCandidate    