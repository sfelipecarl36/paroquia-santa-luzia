import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'

import { AuthProvider } from '../../contexts/AuthContext'
import { TelaCarregando } from '../ui/States'

/**
 * Raiz das rotas /admin. A sessão do Supabase só é inicializada aqui,
 * para que o site público não carregue a autenticação no primeiro acesso.
 */
export default function AdminRoot() {
  return (
    <AuthProvider>
      <Suspense fallback={<TelaCarregando />}>
        <Outlet />
      </Suspense>
    </AuthProvider>
  )
}
