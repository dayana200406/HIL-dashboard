/**
 * Metabase public dashboard URLs — override via VITE_* env (see .env.example).
 * Trimming avoids accidental whitespace from copy-paste in Netlify env UI.
 */
const t = (v) => (typeof v === 'string' ? v.trim() : '')

const DEFAULTS = {
  caseCoverage:
    'https://meta.5cn.co.in/public/dashboard/79976dc0-9ba3-43a6-8f87-58d4eb849ee5',
  tat: 'https://meta.5cn.co.in/public/dashboard/a2e3e07d-78ad-4617-9ed9-03db8182b255',
  errors:
    'https://meta.5cn.co.in/public/dashboard/47d86f19-f93e-4b4f-9a38-87414df0efee',
}

export function getDashboardUrls() {
  return {
    caseCoverage:
      t(import.meta.env.VITE_METABASE_CASE_COVERAGE_URL) ||
      DEFAULTS.caseCoverage,
    tat: t(import.meta.env.VITE_METABASE_TAT_URL) || DEFAULTS.tat,
    errors: t(import.meta.env.VITE_METABASE_ERRORS_URL) || DEFAULTS.errors,
  }
}
