/**
 * Format file size in bytes to human-readable string
 * @param {number} bytes
 * @returns {string}
 */
export function formatBytes(bytes) {
  if (!bytes) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${units[i]}`
}

/**
 * Get uppercase file extension from filename
 * @param {string} name
 * @returns {string}
 */
export function getExt(name) {
  return name.split('.').pop().toUpperCase()
}

/**
 * Auto-detect period (YYYY-MM) from filename containing e.g. "Q2 2025"
 * @param {string} name
 * @returns {string}
 */
export function detectPeriod(name) {
  const match = name.match(/Q(\d)\s*(\d{4})/i)
  if (!match) return ''
  const qMap = { '1': '03', '2': '06', '3': '09', '4': '12' }
  return `${match[2]}-${qMap[match[1]] ?? '01'}`
}

/**
 * Auto-detect category (premi | claim) from filename
 * @param {string} name
 * @returns {'premi'|'claim'}
 */
export function detectCategory(name) {
  return name.toLowerCase().includes('claim') ? 'claim' : 'premi'
}
