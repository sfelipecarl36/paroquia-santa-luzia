import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

import type { User } from '@supabase/supabase-js'

import { supabase } from '../services/supabase'
import { verificarAdmin } from '../services/authService'

interface Admin {
  user_id: string
  nome: string
}

interface AuthContextType {
  user: User | null
  admin: Admin | null
  loading: boolean
  isAdmin: boolean
  refreshAdmin: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [admin, setAdmin] = useState<Admin | null>(null)
  const [loading, setLoading] = useState(true)

  const verificacaoAtual = useRef(0)
  const usuarioAtual = useRef<string | null>(null)

  const carregarAdmin = useCallback(async (userId: string) => {
    const verificacao = ++verificacaoAtual.current

    try {
      const resultado = await verificarAdmin(userId)

      if (verificacao !== verificacaoAtual.current) return

      setAdmin(resultado)
    } catch (error) {
      if (verificacao !== verificacaoAtual.current) return

      console.error('Erro ao verificar administrador:', error)
      setAdmin(null)
    } finally {
      if (verificacao === verificacaoAtual.current) {
        setLoading(false)
      }
    }
  }, [])

  const refreshAdmin = useCallback(async () => {
    if (!user) {
      verificacaoAtual.current++
      setAdmin(null)
      setLoading(false)
      return
    }

    setLoading(true)
    await carregarAdmin(user.id)
  }, [user, carregarAdmin])

  useEffect(() => {
    let ativo = true

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!ativo) return

      const currentUser = session?.user ?? null

      setUser(currentUser)
      usuarioAtual.current = currentUser?.id ?? null

      if (!currentUser) {
        verificacaoAtual.current++
        setAdmin(null)
        setLoading(false)
        return
      }

      // A renovação do token não exige nova verificação administrativa.
      if (event === 'TOKEN_REFRESHED') {
        return
      }

      setLoading(true)

      // Executa a consulta fora do callback de autenticação.
      window.setTimeout(() => {
        if (!ativo || usuarioAtual.current !== currentUser.id) {
          return
        }

        void carregarAdmin(currentUser.id)
      }, 0)
    })

    return () => {
      ativo = false
      usuarioAtual.current = null
      verificacaoAtual.current++
      subscription.unsubscribe()
    }
  }, [carregarAdmin])

  return (
    <AuthContext.Provider
      value={{
        user,
        admin,
        loading,
        isAdmin: !!admin,
        refreshAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth precisa ser utilizado dentro de AuthProvider.'
    )
  }

  return context
}
