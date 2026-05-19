import { useMemo } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { getDashboardUrls } from '../config/dashboardUrls'

const TAB_META = {
  'case-coverage': { title: 'Case Coverage', key: 'caseCoverage' },
  tat: { title: 'TAT', key: 'tat' },
  errors: { title: 'Errors', key: 'errors' },
}

export function DashboardEmbedPage() {
  const { tab } = useParams()
  const urls = useMemo(() => getDashboardUrls(), [])

  if (!tab || !TAB_META[tab]) {
    return <Navigate to="/dashboard/case-coverage" replace />
  }

  const meta = TAB_META[tab]
  const src = urls[meta.key]

  return (
    <div className="dashboard-page">
      <section className="embed-card card" aria-label={meta.title}>
        <iframe
          title={`Metabase: ${meta.title}`}
          src={src}
          className="embed-card__frame"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="fullscreen"
        />
      </section>
    </div>
  )
}
