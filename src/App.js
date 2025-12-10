import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { WiDaySunny, WiCloud, WiRain, WiSnow, WiThunderstorm } from "react-icons/wi";
import "./App.css";

// Pages (all use same style)
function Dashboard() {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [weather, setWeather] = useState(null);
  const apiKey = "f9dd622c00d7570bfcac081ae1de6c8c";

  const getWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError("");
    setWeather(null);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      if (!response.ok) {
        if (response.status === 404) throw new Error("City not found");
        if (response.status === 429) throw new Error("API limit exceeded");
        throw new Error("Network error");
      }
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (main) => {
    switch (main) {
      case "Clear": return <WiDaySunny size={80} color="#f39c12" />;
      case "Clouds": return <WiCloud size={80} color="#95a5a6" />;
      case "Rain": return <WiRain size={80} color="#3498db" />;
      case "Snow": return <WiSnow size={80} color="#5dade2" />;
      case "Thunderstorm": return <WiThunderstorm size={80} color="#8e44ad" />;
      default: return <WiDaySunny size={80} color="#f1c40f" />;
    }
  };

  return (
    <div>
      <div className="header">
        <h1>Hello, User</h1>
        <div className="search-box">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search city..."
          />
          <button onClick={getWeather}>Search</button>
        </div>
      </div>

      <div className="cards-row">
        {weather && (
          <div className="card weather-card">
            {getWeatherIcon(weather.weather[0].main)}
            <h2>{weather.name}</h2>
            <p className="temp">{weather.main.temp}°C</p>
            <div className="details-row">
              <div>Humidity: {weather.main.humidity}%</div>
              <div>Pressure: {weather.main.pressure} hPa</div>
              <div>Condition: {weather.weather[0].description}</div>
            </div>
          </div>
        )}

        <div className="card air-card">
          <h3>Air Quality</h3>
          <p>Standard</p>
          <p>Wind: Moderate</p>
        </div>
      </div>

      <div className="prediction">
        <h3>Next 5 Days</h3>
        <div className="prediction-row">
          <div className="predict-card">Mon — Sunny — 28°C</div>
          <div className="predict-card">Tue — Cloudy — 24°C</div>
          <div className="predict-card">Wed — Rainy — 20°C</div>
          <div className="predict-card">Thu — Thunder — 18°C</div>
          <div className="predict-card">Fri — Clear — 30°C</div>
        </div>
      </div>

      {loading && <div className="spinner"></div>}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

// Dummy pages for other tabs (same style preserved)
function AirQuality() {
  return <h2 style={{color:"#2c3e50"}}>Air Quality Page</h2>;
}
function Forecast() {
  return <h2 style={{color:"#2c3e50"}}>Forecast Page</h2>;
}
function Settings() {
  return <h2 style={{color:"#2c3e50"}}>Settings Page</h2>;
}

// App Component with Sidebar
export default function App() {
  return (
    <Router>
      <div className="dashboard">
        <div className="sidebar">
          <h2>WeatherUI</h2>
          <ul>
            <li><NavLink to="/" end>Dashboard</NavLink></li>
            <li><NavLink to="/air-quality">Air Quality</NavLink></li>
            <li><NavLink to="/forecast">Forecast</NavLink></li>
            <li><NavLink to="/settings">Settings</NavLink></li>
          </ul>
        </div>

        <div className="main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/air-quality" element={<AirQuality />} />
            <Route path="/forecast" element={<Forecast />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
