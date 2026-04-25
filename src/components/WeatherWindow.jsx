import partlyCloudyImg from "../assets/partly-cloudy.jpg"
import cloudyImg from "../assets/cloudy.jpg"
import rainyImg from "../assets/rainy.jpg"
import sunnyImg from "../assets/sunny.jpg"
import snowyImg from "../assets/snowy.jpg"
import thunderstormImg from "../assets/thunderstorm.jpg"
import { useState, useEffect } from "react"

export function WeatherWindow() {
  const [weather, setWeather] = useState({ temp: null, description: null })
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
  const lat = 41.8459
  const long = -70.9495
  const API_CALL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=${API_KEY}`

  useEffect(() => {
    async function fetchWeatherData() {
      try {
        const result = await fetch(API_CALL)
        const data = await result.json()
        setWeather({
          description: parseWeatherDescription(data.weather[0].main),
          temp: kelvinToCelsius(data.main.temp).toFixed(),
        })
      } catch (err) {
        console.error(err)
      }
    }
    fetchWeatherData()
  }, [API_CALL])

  function kelvinToCelsius(kelvin) {
    return ((kelvin - 273.15) * 9) / 5 + 32
  }

  function parseWeatherDescription(description) {
    switch (description) {
      case "Rain":
        return "Rainy"
      case "Clear":
        return "Sunny"
      case "Snow":
        return "Snowy"
      case "Thunderstorm":
        return "Thunderstorms"
      case "Clouds":
        return "Cloudy"
      default:
        return "weather"
    }
  }

  function generateImageByDescription(description) {
    switch (description) {
      case "Rainy":
        return rainyImg
      case "Sunny":
        console.log("here")
        return sunnyImg
      case "Snowy":
        return snowyImg
      case "Thunderstorms":
        return thunderstormImg
      case "Cloudy":
        return cloudyImg
      default:
        return null
    }
  }

  return (
    <main>
      <section className="widget" id="btn-widget">
        <button>Today</button>
        <h3>{}</h3>
      </section>

      <section className="widget" id="img-widget">
        <img
          src={generateImageByDescription(weather.description)}
          alt="weather"
        />
      </section>
      <div id="bottom-widgets">
        <section className="widget bottom-widget" id="temp-widget">
          <h2 id="temp-header">{weather.temp}° F</h2>
          <h2 id="weather-description">{weather.description}</h2>
        </section>
        <section className="widget bottom-widget" id="time-widget">
          <h2>{new Date().toLocaleString().split(",")[0]}</h2>
          <h2>{new Date().toLocaleString().split(",")[1]}</h2>
        </section>
      </div>
    </main>
  )
}
