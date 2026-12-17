import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'

import { AuthProvider, useAuth } from './contexts/AuthContext'
import ScrollToTop from './components/ScrollToTop'
import SiteLayout from './components/layout/SiteLayout'
import { LoadingState } from './components/ui/States'
import Home from './pages/Home'

// Páginas públicas secundárias — carregadas sob demanda.
const Paroquia = lazy(() => import('./pages/Paroquia'))
const Noticias = lazy(() => import('./pages/Noticias'))
const NoticiaDetalhe = lazy(() => import('./pages/NoticiaDetalhe'))
const Missas = lazy(() => import('./pages/Missas'))
const Doacoes = lazy(() => import('./pages/Doacoes'))
const Pastorais = lazy(() => import('./pages/Pastorais'))
const Galeria = lazy(() => import('./pages/Galeria'))
const Contato = lazy(() => import('./pages/Contato'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Painel administrativo — isolado do bundle público.
const Login = lazy(() => import('./pages/Admin/Login'))
const Dashboard = lazy(() => import('./pages/Admin/Dashboard'))
const NoticiasAdmin = lazy(() => import('./pages/Admin/NoticiasAdmin'))
const NoticiaForm = lazy(() => import('./pages/Admin/NoticiaForm'))
const MissasAdmin = lazy(() => import('./pages/Admin/MissasAdmin'))
const DoacoesAdmin = lazy(() => import('./pages/Admin/DoacoesAdmin'))
const GaleriaAdmin = lazy(() => import('./pages/Admin/GaleriaAdmin'))

function TelaCarregando({ label }: { label?: string }) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#f6f4ee]">
      <LoadingState label={label} />
    </div>
  )
}

function ProtectedAdmin() {
  const { user, isAdmin, loading } = useAuth()

  if (loading) {
    return <TelaCarregando label="Verificando acesso..." />
  }

  if (!user || !isAdmin) {
    return <Navigate to="/admin/login" replace />
  }

  return <Outlet />
}

function AdminSuspense() {
  return (
    <Suspense fallback={<TelaCarregando />}>
      <Outlet />
    </Suspense>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/paroquia" element={<Paroquia />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/noticias/:slug" element={<NoticiaDetalhe />} />
        <Route path="/missas" element={<Missas />} />
        <Route path="/doacoes" element={<Doacoes />} />
        <Route path="/dizimo" element={<Navigate to="/doacoes" replace />} />
        <Route path="/pastorais" element={<Pastorais />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<AdminSuspense />}>
        <Route path="/admin/login" element={<Login />} />

        <Route element={<ProtectedAdmin />}>
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/noticias" element={<NoticiasAdmin />} />
          <Route path="/admin/noticias/nova" element={<NoticiaForm />} />
          <Route path="/admin/noticias/editar/:id" element={<NoticiaForm />} />
          <Route path="/admin/missas" element={<MissasAdmin />} />
          <Route path="/admin/doacoes" element={<DoacoesAdmin />} />
          <Route path="/admin/galeria" element={<GaleriaAdmin />} />
          <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </HelmetProvider>
  )
}
