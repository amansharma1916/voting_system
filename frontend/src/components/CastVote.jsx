import { useEffect , useState} from 'react'
import '../Styles/CastVote.css'
import { use } from 'react'
const backendUrl = import.meta.env.VITE_BACKEND_URL;


const CastVote = () => {

  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
  const fetchCandidates = async () => {
    const response = await fetch(`${backendUrl}/candidates`);
    const data = await response.json();
    setCandidates(data);
  };

  fetchCandidates();
}, []);

const handleVote = async (candidateId) => {
  console.log(`Voted for candidate with ID: ${candidateId}`);
  try {
    const response = await fetch(`${backendUrl}/vote/${candidateId}`, {
      method: 'PUT',
    });
    const data = await response.json();
    alert(`Vote cast successfully for ${data.candidate.candidateName}!`);

  } catch (error) {
    console.log('Error casting vote. Please try again.',error);
  }
}


  return (
    <main className="cast-page">
      <div className="cast-glow" aria-hidden="true"></div>

      <section className="cast-wrapper">
        <p className="cast-eyebrow">Election Day</p>
        <h1>Cast Your Vote</h1>
        <p className="cast-subtitle">Select one candidate from the cards below.</p>

        <div className="candidate-grid">
          {candidates.map((candi)=>{
            return (
              <div className="candidate-card" key={candi._id}>
                <h1>{candi.candidateName}</h1>
                <h2>{candi.partySymbol}</h2>
                <button className='vote-btn' onClick={()=>{handleVote(candi._id)}}>Vote</button>
              </div>
            )
          })}
          
          
        </div>
      </section>
    </main>
  )
}

export default CastVote 