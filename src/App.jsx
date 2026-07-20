import Sidebar    from './components/Sidebar'
import Topbar     from './components/Topbar'
import UploadPage from './pages/UploadPage'
import './App.css'

export default function App() {
  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      <Sidebar />
      <div className="d-flex flex-column flex-grow-1" style={{ minWidth: 0 }}>
        <Topbar />
        <UploadPage />
      </div>
    </div>
  )
}
