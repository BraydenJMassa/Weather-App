import { WeatherWindow } from "./components/WeatherWindow"
import "./styles/main.css"

export default function App() {
  return (
    <div className="App">
      <header>
        <h1>Weather</h1>
      </header>
      <WeatherWindow />
      <footer>
        <button id="change-location-btn">Change Location</button>
        <p>
          Data provided by{" "}
          <a
            href="https://openweathermap.org/"
            rel="noreferrer"
            target="_blank"
          >
            OpenWeather API
          </a>
        </p>
      </footer>
    </div>
  )
}
