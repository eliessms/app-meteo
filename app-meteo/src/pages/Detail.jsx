import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Loader from '../components/Loader'

const API_KEY = 'REMPLACE_PAR_TA_CLE'

function Detail() {
  const { ville } = useParams()
  const navigate = useNavigate()
  const [previsions, setPrevisions] = useState(null)
  const [loading, setLoading] = useState(false)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    const fetchPrevisions = async () => {
      setLoading(true)
      setErreur(null)
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${ville}&appid=${API_KEY}&units=metric&lang=fr`
        )
        if (!res.ok) throw new Error('Données introuvables')
        const data = await res.json()
        setPrevisions(data)
      } catch (err) {
        setErreur(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchPrevisions()
  }, [ville])

  const parJour = previsions?.list.filter((_, i) => i % 8 === 0).slice(0, 5)

  return (
    <div className="container">
      <button onClick={() => navigate(-1)} className="btn-retour">← Retour</button>
      <h2>Prévisions pour {ville}</h2>

      {loading && <Loader />}
      {erreur && <p className="erreur">❌ {erreur}</p>}

      {parJour && !loading && (
        <div className="previsions">
          {parJour.map((jour, i) => (
            <div key={i} className="carte-jour">
              <p className="jour-date">
                {new Date(jour.dt * 1000).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'short' })}
              </p>
              <img
                src={`https://openweathermap.org/img/wn/${jour.weather[0].icon}@2x.png`}
                alt={jour.weather[0].description}
              />
              <p className="jour-temp">{Math.round(jour.main.temp)}°C</p>
              <p className="jour-desc">{jour.weather[0].description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Detail