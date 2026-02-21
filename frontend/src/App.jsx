import HomePage from './components/HomePage'
import {Routes , Route} from 'react-router-dom'
import CastVote from './components/CastVote'
import RegisterCandidate from './components/RegisterCandidate'
import AdminPanel from './components/AdminPanel'

function App() {

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path='/cast-vote' element={<CastVote />} />
      <Route path='/register-candidate' element={<RegisterCandidate />} />
      <Route path='/admin-panel' element={<AdminPanel />} />
    </Routes>
  )
}

export default App
