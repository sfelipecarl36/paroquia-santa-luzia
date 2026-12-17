import { Navigate, Outlet } from 'react-router-dom'

import { useAuth } from '../../contexts/AuthContext'
import { TelaCarregando } from '../ui/States'

/** Libera as rotas do painel apenas para administradores autenticados. */
export default function ProtectedAdmin() {
  const { user, isAdmin, loading } = useAuth()

  if (loading) {
    return <TelaCarregando label="Verificando acesso..." />
  }

  if (!user || !isAdmin) {
    return <Navigate to="/admin/login" replace />
  }

  return <Outlet />
}
