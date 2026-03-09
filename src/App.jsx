import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import DefaultLayout from "./layouts/DefaultLayout";
import HomePage from "./pages/HomePage"
import SettingsPage from "./pages/SettingsPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route Component={DefaultLayout}>
          <Route path='/' Component={HomePage} />
          <Route path='/settings' Component={SettingsPage} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App