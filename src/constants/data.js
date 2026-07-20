export const CEDANTS = [
  { code: '1001', name: 'PT Asuransi Jiwa Manulife' },
  { code: '1102', name: 'PT Asuransi Sinar Mas' },
  { code: '1203', name: 'PT Zurich Topas Life' },
  { code: '1304', name: 'PT Asuransi Allianz Life' },
  { code: '1405', name: 'PT Asuransi AXA Financial' },
  { code: '1506', name: 'PT Prudential Life Assurance' },
  { code: '1607', name: 'PT Asuransi Jasindo' },
  { code: '1708', name: 'PT Tripakarta Reinsurance' },
  { code: '1809', name: 'PT ACA Reinsurance Indonesia' },
  { code: '1910', name: 'PT Reasuransi Indonesia Utama' },
]

export const NAV_LINKS = [
  { label: 'Dashboard',     icon: 'bi-house'          },
  { label: 'Upload File',   icon: 'bi-cloud-arrow-up' },
  { label: 'Bordero List',  icon: 'bi-table'          },
  { label: 'Validasi Data', icon: 'bi-shield-check'   },
  { label: 'Laporan',       icon: 'bi-bar-chart'      },
  { label: 'Arsip',         icon: 'bi-archive'        },
  { label: 'Pengaturan',    icon: 'bi-gear'           },
]

export const STATS = [
  {
    icon: 'bi-cloud-arrow-up',
    iconBg: 'rgba(99,102,241,0.12)',
    iconColor: '#6366f1',
    value: '128',
    label: 'Total Upload Bulan Ini',
    trend: '+12%',
    trendUp: true,
  },
  {
    icon: 'bi-building',
    iconBg: 'rgba(14,165,233,0.12)',
    iconColor: '#0ea5e9',
    value: '34',
    label: 'Cedant Aktif',
    trend: '+3',
    trendUp: true,
  },
  {
    icon: 'bi-patch-check',
    iconBg: 'rgba(16,185,129,0.12)',
    iconColor: '#10b981',
    value: '96%',
    label: 'Tingkat Validasi',
    trend: '+2%',
    trendUp: true,
  },
]
