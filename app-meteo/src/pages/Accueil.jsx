import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import WeatherCard from '../components/WeatherCard'
import Loader from '../components/Loader'

const API_KEY = 'cf28bc9a39562a610a4d32ff3922176c'
function Accueil() {
  const [ville, setVille] = useState('Paris')
  const [meteo, setMeteo] = useState(null)
  const [loading, setLoading] = useState(false)
  const [erreur, setErreur] = useState(null)
  const [favoris, setFavoris] = useState(() => {
    return JSON.parse(localStorage.getItem('favoris')) || []
  })
  const navigate = useNavigate()

  useEffect(() => {
    const fetchMeteo = async () => {
      setLoading(true)
      setErreur(null)
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${ville}&appid=${API_KEY}&units=metric&lang=fr`
        )
        if (!res.ok) throw new Error('Ville introuvable')
        const data = await res.json()
        setMeteo(data)
      } catch (err) {
        setErreur(err.message)
        setMeteo(null)
      } finally {
        setLoading(false)
      }
    }
    fetchMeteo()
  }, [ville])

  const toggleFavori = (nomVille) => {
    const nouveauxFavoris = favoris.includes(nomVille)
      ? favoris.filter(f => f !== nomVille)
      : [...favoris, nomVille]
    setFavoris(nouveauxFavoris)
    localStorage.setItem('favoris', JSON.stringify(nouveauxFavoris))
  }

  return (
    <div className="container">
      <h1>🌤 Météo</h1>
      <SearchBar onSearch={setVille} />

      {favoris.length > 0 && (
        <div className="favoris">
          <p>Favoris :</p>
          {favoris.map(f => (
            <button key={f} onClick={() => setVille(f)} className="btn-favori">
              ⭐ {f}
            </button>
          ))}
        </div>
      )}

      {loading && <Loader />}
      {erreur && <p className="erreur">❌ {erreur}</p>}
      {meteo && !loading && (
        <WeatherCard
          meteo={meteo}
          estFavori={favoris.includes(meteo.name)}
          onToggleFavori={() => toggleFavori(meteo.name)}
          onVoirDetail={() => navigate(`/detail/${meteo.name}`)}
        />
      )}
    </div>
  )
}

export default Accueil