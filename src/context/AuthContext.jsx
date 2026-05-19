import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import {
  getFirebaseAuth,
  getFirebaseInitError,
  isFirebaseConfigured,
} from '../firebase'

/* eslint-disable react-refresh/only-export-components -- context + hook pattern */
const AuthContext = createContext(null)

function getInitialUser() {
  if (!isFirebaseConfigured()) return null
  return getFirebaseAuth() ? undefined : null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getInitialUser)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!isFirebaseConfigured()) return undefined
    const auth = getFirebaseAuth()
    if (!auth) return undefined
    return onAuthStateChanged(auth, (next) => {
      setUser(next ?? null)
      setError(null)
    })
  }, [])

  const login = useCallback(async (email, password) => {
    setError(null)
    if (!isFirebaseConfigured()) {
      const err = new Error(
        'Firebase is not configured. Add VITE_FIREBASE_* variables to your .env file.',
      )
      setError(err)
      throw err
    }
    const auth = getFirebaseAuth()
    if (!auth) {
      const err = new Error(
        getFirebaseInitError() ||
          'Firebase Auth failed to initialize. Check your web app config in .env.',
      )
      setError(err)
      throw err
    }
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (e) {
      setError(e)
      throw e
    }
  }, [])

  const logout = useCallback(async () => {
    setError(null)
    const auth = getFirebaseAuth()
    if (!auth) return
    await signOut(auth)
  }, [])

  const firebaseInitError = getFirebaseInitError()

  const value = useMemo(
    () => ({
      user: user === undefined ? undefined : user,
      loading: user === undefined && isFirebaseConfigured(),
      error,
      login,
      logout,
      firebaseReady: isFirebaseConfigured(),
      firebaseInitError,
    }),
    [user, error, login, logout, firebaseInitError],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return ctx
}
