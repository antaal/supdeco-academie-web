import Navbar from './Navbar'

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="contenu">{children}</main>
      <footer className="pied">Supdeco Dakar – M1 Génie Logiciel</footer>
    </>
  )
}