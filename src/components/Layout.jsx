import { Outlet } from 'react-router'
import Navbar from './Navbar'

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="contenu">
        <Outlet />
      </main>
      <footer className="pied">Supdeco Dakar – M1 Génie Logiciel</footer>
    </>
  )
}