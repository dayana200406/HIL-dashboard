import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import Login from './Login'
import ProtectedRoute from './ProtectedRoute'
import { DashboardEmbedPage } from './pages/DashboardEmbedPage'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard/:tab" element={<DashboardEmbedPage />} />
        <Route
          path="/dashboard"
          element={<Navigate to="/dashboard/case-coverage" replace />}
        />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard/case-coverage" replace />} />
      <Route path="*" element={<Navigate to="/dashboard/case-coverage" replace />} />
    </Routes>
  )
}
