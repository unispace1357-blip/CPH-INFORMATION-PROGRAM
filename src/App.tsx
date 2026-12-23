import { WebLock } from './components/WebLock'
import { GuestLanguageProvider } from './i18n/GuestLanguageProvider'
import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { GuideLayout } from './components/layout/GuideLayout'
import { GuestPage } from './pages/guest/GuestPage'
import { StaffPage } from './pages/staff/StaffPage'
import { StaffHelpPage } from './pages/staff/StaffHelpPage'
import { StaffEmailPage } from './pages/staff/StaffEmailPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  const publicTest = import.meta.env.MODE === 'public-test'
  const web = publicTest && import.meta.env.BASE_URL !== './'
  const staff = <GuideLayout audience="staff" />
  const Router = publicTest ? HashRouter : BrowserRouter
  return (
    <GuestLanguageProvider>
      <Router>
        <Routes>
          {/* Recover links previously broken by fragment anchors under HashRouter. */}
          <Route path="staff-essentials" element={<Navigate to="/staff" replace />} />
          <Route path="hotel-information" element={<Navigate to="/guest" replace />} />
          <Route path="staff" element={web ? <WebLock role="staff">{staff}</WebLock> : staff}>
            <Route index element={<StaffPage />} />
            <Route path="help" element={<StaffHelpPage />} />
            <Route path="email" element={<StaffEmailPage />} />
            <Route path="work" element={<StaffPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route element={<GuideLayout audience="guest" />}>
            <Route index element={<Navigate to={publicTest && !web ? '/staff' : '/guest'} replace />} />
            <Route path="guest" element={<GuestPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Router>
    </GuestLanguageProvider>
  )
}
