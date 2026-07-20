import { useState } from 'react'
import Sidebar     from './components/Sidebar'
import Topbar      from './components/Topbar'
import UploadPage  from './pages/UploadPage'
import BorderoPage from './pages/BorderoPage'
import './App.css'

// Konfigurasi judul + breadcrumb per halaman
const PAGE_META = {
  'upload':          { title: 'Upload Bordero',      breadcrumb: ['Home', 'Bordero', 'Upload File'] },
  'bordero-premi': { title: 'Bordero - Premi',      breadcrumb: ['Home', 'Bordero', 'Premi'] },
  'bordero-claim': { title: 'Bordero - Claim',      breadcrumb: ['Home', 'Bordero', 'Claim'] },
}

export default function App() {
  const [page, setPage] = useState('upload')
  const meta = PAGE_META[page] ?? PAGE_META.upload

  const renderPage = () => {
    switch (page) {
      case 'bordero-premi':
        return <BorderoPage type="premi" />
      case 'bordero-claim':
        return <BorderoPage type="claim" />
      case 'upload':
      default:
        return <UploadPage />
    }
  }

  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      <Sidebar active={page} onNavigate={setPage} />
      <div className="d-flex flex-column grow" style={{ minWidth: 0 }}>
        <Topbar title={meta.title} breadcrumb={meta.breadcrumb} />
        {renderPage()}
      </div>
    </div>
  )
}