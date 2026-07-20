import { useState } from 'react'
import BorderoFilterBar from '../components/BorderoFilterBar'
import BorderoTable from '../components/BorderoTable'
import {
  BORDERO_PREMI_COLUMNS, BORDERO_PREMI_DATA,
  BORDERO_CLAIM_COLUMNS, BORDERO_CLAIM_DATA,
} from '../constants/data'

/**
 * @param {{ type: 'premi' | 'claim' }} props
 */
export default function BorderoPage({ type }) {
  const isPremi = type === 'premi'
  const columns = isPremi ? BORDERO_PREMI_COLUMNS : BORDERO_CLAIM_COLUMNS
  const data = isPremi ? BORDERO_PREMI_DATA : BORDERO_CLAIM_DATA // masih kosong — halaman ini baru tampilan

  const [cedant, setCedant] = useState(null)
  const [product, setProduct] = useState('')
  const [plan, setPlan] = useState('')
  const [periodType, setPeriodType] = useState('range')
  const [startPeriod, setStartPeriod] = useState('')
  const [endPeriod, setEndPeriod] = useState('')

  return (
    <main className="p-4" style={{ background: '#f1f5f9', minHeight: '100vh' }}>

      {/* Page header */}
      <div className="mb-3">
        <div className="fw-bold text-dark" style={{ fontSize: 18 }}>
          Bordero - {isPremi ? 'Premi' : 'Claim'}
        </div>
        <div className="text-secondary" style={{ fontSize: 12.5 }}>
          {isPremi
            ? 'Lihat dan unduh data bordero premi berdasarkan cedant, product, dan periode.'
            : 'Lihat dan unduh data bordero claim berdasarkan cedant, product, dan periode.'}
        </div>
      </div>

      <BorderoFilterBar
        cedant={cedant} onCedantChange={setCedant}
        product={product} onProductChange={setProduct}
        plan={plan} onPlanChange={setPlan}
        periodType={periodType} onPeriodTypeChange={setPeriodType}
        startPeriod={startPeriod} onStartPeriodChange={setStartPeriod}
        endPeriod={endPeriod} onEndPeriodChange={setEndPeriod}
        onRefresh={() => {}}
        onProcess={() => {}}
        onDownload={() => {}}
      />

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-3">
          <BorderoTable columns={columns} data={data} />
        </div>
      </div>
    </main>
  )
}