import { Link } from "react-router-dom";

const SettingsPage = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-950 text-white p-4 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-3xl mx-auto">

        {/* TITOLO E TORNA INDIETRO */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-4xl font-black flex items-center gap-4">
            <span className="bg-blue-600/20 p-3 rounded-2xl shadow-inner">⚙️</span>
            Impostazioni
          </h2>
          <Link
            to="/"
            className="bg-slate-900 hover:bg-slate-800 px-6 py-2 rounded-xl text-sm font-bold transition border border-slate-800 flex items-center gap-2"
          >
            ✕ Chiudi
          </Link>
        </div>

        <div className="grid gap-6">

          {/* SEZIONE 1: PREFERENZE UNITÀ */}
          <section className="bg-slate-900/40 backdrop-blur-md p-6 rounded-3xl border border-slate-800 shadow-xl">
            <h3 className="text-blue-400 uppercase text-xs font-black tracking-[0.2em] mb-4">Parametri Display</h3>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-lg">Unità Temperatura</p>
                  <p className="text-sm text-slate-500">Visualizzazione gradi in tutta l'app</p>
                </div>
                <div className="flex bg-black/40 p-1 rounded-2xl border border-slate-800">
                  <button className="bg-blue-600 text-white px-5 py-2 rounded-xl font-bold text-sm shadow-lg">°C</button>
                  <button className="text-slate-500 px-5 py-2 rounded-xl font-bold text-sm hover:text-slate-300">°F</button>
                </div>
              </div>

              <div className="h-px bg-slate-800/50 w-full" />

              <div className="flex items-center justify-between opacity-50 cursor-not-allowed">
                <div>
                  <p className="font-bold text-lg">Velocità Vento</p>
                  <p className="text-sm text-slate-500">Km/h, Mph o Nodi</p>
                </div>
                <p className="text-xs font-mono bg-slate-800 px-2 py-1 rounded">Km/h</p>
              </div>
            </div>
          </section>

          {/* SEZIONE 2: MAPPA SATELLITARE */}
          <section className="bg-slate-900/40 backdrop-blur-md p-6 rounded-3xl border border-slate-800 shadow-xl">
            <h3 className="text-blue-400 uppercase text-xs font-black tracking-[0.2em] mb-4">Configurazione Radar</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="flex items-center gap-4 p-4 rounded-2xl bg-blue-600/10 border-2 border-blue-600 text-left">
                <span className="text-3xl">🗺️</span>
                <div>
                  <p className="font-bold">Voyager</p>
                  <p className="text-xs text-blue-300">Default Light Mode</p>
                </div>
              </button>
              <button className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/40 border-2 border-slate-800 text-left hover:border-slate-600 transition">
                <span className="text-3xl">🌑</span>
                <div>
                  <p className="font-bold">Dark Matter</p>
                  <p className="text-xs text-slate-500 text-nowrap italic">Prossimamente</p>
                </div>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;