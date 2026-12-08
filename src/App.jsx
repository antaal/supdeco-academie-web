import { useState } from 'react'
import Layout from './components/Layout'
import CoursPage from './pages/CoursPage'
import EtudiantsPage from './pages/EtudiantsPage'

export default function App() {
  const [page, setPage] = useState('cours')

  return (
    <Layout pageActive={page} onNaviguer={setPage}>
      {page === 'cours' ? <CoursPage /> : <EtudiantsPage />}
    </Layout>
  )
}