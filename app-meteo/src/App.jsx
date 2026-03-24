import { Routes, Route } from 'react-router-dom'
import Accueil from './pages/Accueil'
import Detail from './pages/Detail'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/detail/:ville" element={<Detail />} />
    </Routes>
  )
}

export default App