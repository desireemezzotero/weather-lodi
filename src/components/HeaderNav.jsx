import { Link } from "react-router-dom";

const HeaderNav = () => {
  return (
    <header className="p-6 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-950/90 backdrop-blur-sm">

      <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <div className="text-4xl">🌦️</div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            GeoMeteo<span className="text-blue-400">Lodi</span>
          </h1>
          <p className="text-xs text-slate-400 font-mono">Satellite View v1.0</p>
        </div>
      </Link>

      <div className="flex items-center gap-3">

        {/* aggiorna */}
        <button onClick={() => window.location.reload()}
          className="hidden md:flex bg-slate-800 text-white px-4 py-2 rounded-xl font-semibold hover:bg-slate-700 transition text-sm items-center gap-2 border border-slate-700" >
          <span>🔄</span>
          Aggiorna
        </button>

        {/* impsotazioni */}
        <Link to="/settings" className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-500 transition shadow-lg text-sm flex items-center gap-2 active:scale-95" >
          <span className="text-lg">⚙️</span>
          <span className="hidden sm:inline font-bold">Impostazioni</span>
        </Link>
      </div>
    </header >
  );
};

export default HeaderNav;