import { Outlet } from "react-router-dom";
import HeaderNav from "../components/HeaderNav"
import Footer from "../components/Footer"

const DefaultLayout = () => {
  return (
    <>
      <header>
        <HeaderNav />
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <Footer />
      </footer >
    </>
  )
}

export default DefaultLayout