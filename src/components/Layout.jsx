import Navbar from './Navbar'

export default function Layout({ children, pageActive, onNaviguer }) {
  return (
    <>
      <Navbar pageActive={pageActive} onNaviguer={onNaviguer} />
      <main className="contenu">{children}</main>
      <footer className="pied">Supdeco Dakar – M1 Génie Logiciel</footer>
    </>
  )
}