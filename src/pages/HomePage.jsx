import { useEffect, useState } from "react"
import axios from "axios"

/* componenti per la mappa */
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import iconUrl from 'leaflet/dist/images/marker-icon.png'
import iconShadowUrl from 'leaflet/dist/images/marker-shadow.png'

let DefaultIcon = L.icon({
  iconUrl: iconUrl,
  shadowUrl: iconShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;

const LODI_COORDS = [45.3139, 9.5032];

function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

function HomePage() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const getMeteo = async () => {
      try {
        const res = await axios.get(
          `https://api.open-meteo.com/v1/forecast?latitude=${LODI_COORDS[0]}&longitude=${LODI_COORDS[1]}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=Europe/Berlin`
        );
        setWeather(res.data);
      } catch (error) {
        console.error('Errore nel recupero dati:', error);
      }
    };
    getMeteo();
  }, []);

  /* icone in base al codice del meteo */
  const getWeatherIcon = (code) => {
    if (code === 0) return "☀️";
    if (code >= 1 && code <= 3) return "☁️";
    if (code >= 51 && code <= 67) return "🌧️";
    if (code >= 71 && code <= 77) return "❄️";
    if (code >= 80 && code <= 82) return "🌦️";
    if (code >= 95) return "⛈️";
    return "☀️";
  };

  /* caricamento */
  if (!weather) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-center">
        <div className="animate-pulse text-white">
          <div className="text-8xl mb-4">🌍</div>
          <h1 className="text-2xl font-bold">Caricamento...</h1>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-slate-950 text-white font-sans flex flex-col">

      <div className="p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* sezione mappa */}
        <section className="lg:col-span-2 bg-slate-900 p-4 rounded-3xl shadow-2xl border border-slate-800 flex flex-col">
          <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <span className="text-red-500">📍</span> Posizione Radar
            </h2>
            <div className="bg-slate-800 text-xs text-slate-400 px-3 py-1 rounded-full font-mono">
              LAT: {LODI_COORDS[0]}
            </div>
          </div>

          {/* mappa responsive */}
          <div className="h-[50vh] lg:h-full rounded-2xl overflow-hidden border-4 border-slate-800 relative z-10">
            <MapContainer
              center={LODI_COORDS}
              zoom={13}
              scrollWheelZoom={true}
              style={{ height: "100%", width: "100%" }}
            >
              <ChangeView center={LODI_COORDS} zoom={13} />
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
              />
              <Marker position={LODI_COORDS}>
                <Popup>
                  <div className="text-center p-1 text-slate-900">
                    <h3 className="font-bold">Lodi</h3>
                    <p className="text-2xl font-black">{weather.current_weather.temperature}°C</p>
                  </div>
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </section>

        {/* meteo oggi */}
        <section className="space-y-8">
          <div className="from-blue-600 bg-blue-800 p-8 rounded-3xl shadow-xl text-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 text-[15rem] opacity-10">{getWeatherIcon(weather.daily.weathercode[0])}</div>
            <p className="text-sm text-blue-100 uppercase tracking-widest mb-1 relative z-10">Ora a Lodi</p>
            <h3 className="text-5xl font-black relative z-10 flex items-center justify-center gap-3">
              {getWeatherIcon(weather.daily.weathercode[0])}
              {weather.current_weather.temperature}°
            </h3>
          </div>

          {/* meteo prossimi giorni */}
          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl">
            <h4 className="text-lg font-bold mb-5 italic text-slate-400">Tendenza Settimanale</h4>
            <div className="space-y-3">
              {weather.daily.time.slice(1, 7).map((date, index) => (
                <div key={date} className="bg-slate-800/50 p-4 rounded-xl flex items-center justify-between border border-slate-700/50">
                  <span className="text-2xl">{getWeatherIcon(weather.daily.weathercode[index + 1])}</span>
                  <span className="font-bold capitalize">{new Date(date).toLocaleDateString('it-IT', { weekday: 'short' })}</span>
                  <span className="font-mono">{Math.round(weather.daily.temperature_2m_max[index + 1])}°</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  )
}

export default HomePage