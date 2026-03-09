## GeoMeteo Lodi - Radar & Satellite Dashboard
Questo progetto è una Dashboard Meteo Full Stack (Frontend-driven) sviluppata con React e Vite. L'applicazione fornisce dati meteorologici in tempo reale per la città di Lodi, integrando una mappa interattiva satellitare e previsioni dettagliate a 7 giorni tramite API asincrone.

# 🚀 Funzionalità Principali
- Real-time Weather Data: Integrazione con l'API Open-Meteo per recuperare temperatura, velocità del vento e codici WMO in tempo reale.
- Mappa Interattiva: Integrazione di Leaflet con layer personalizzati (CartoDB Voyager) per una visualizzazione radar della posizione geografica.
- Geolocalizzazione Dinamica: Sistema di puntamento automatico su coordinate fisse (Lodi) con marker personalizzati e popup informativi.
- Previsioni Settimanali: Algoritmo di mappatura dei codici meteo (WMO) per visualizzare icone descrittive e temperature min/max per i successivi 7 giorni.
- Navigazione SPA: Gestione delle rotte tramite React Router Dom per una transizione fluida tra Dashboard e Impostazioni.

# 🛠️ Tecnologie Utilizzate
- Core: React 19, Vite
- Mappe: React-Leaflet, Leaflet.js
- Styling: Tailwind CSS 4
- Networking: Axios (Gestione chiamate API)
- Routing: React Router Dom 

# 📦 Istruzioni per l'Installazione
- Clonare il progetto --> git clone <url-repo> --> cd <cartella>
- Installare le dipendenze --> npm install
- Avviare il Server di Sviluppo --> npm run dev

# 🛰️ Struttura del Progetto
- src/components/HeaderNav.jsx: Navigazione principale con link alle impostazioni e aggiornamento dei dati.
- src/components/Footer.jsx: Inserimento della versione del progetto
- src/pages/HomePage.jsx: Core della dashboard, logica API e mappa Leaflet.
- src/pages/SettingPage.jsx: Pannello di configurazione per unità di misura e stile mappa.

# 👀 Risultato finale
![home](/public/home.png)
![settings](/public/settings.png)