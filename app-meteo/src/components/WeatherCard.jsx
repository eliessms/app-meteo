function WeatherCard({ meteo, estFavori, onToggleFavori, onVoirDetail }) {
  return (
    <div className="weather-card">
      <div className="card-header">
        <h2>{meteo.name}, {meteo.sys.country}</h2>
        <button onClick={onToggleFavori} className="btn-star">
          {estFavori ? '⭐' : '☆'}
        </button>
      </div>
      <img
        src={`https://openweathermap.org/img/wn/${meteo.weather[0].icon}@2x.png`}
        alt={meteo.weather[0].description}
      />
      <p className="temp">{Math.round(meteo.main.temp)}°C</p>
      <p className="desc">{meteo.weather[0].description}</p>
      <div className="infos">
        <span>💧 {meteo.main.humidity}%</span>
        <span>💨 {Math.round(meteo.wind.speed)} km/h</span>
        <span>🌡 Ressenti {Math.round(meteo.main.feels_like)}°C</span>
      </div>
      <button onClick={onVoirDetail} className="btn-detail">
        Voir les prévisions →
      </button>
    </div>
  )
}

export default WeatherCard