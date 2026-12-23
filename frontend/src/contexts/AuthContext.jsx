import { AuthContext } from "./Context"

export default function AuthProvider({children}) {
  const values = {}
  return (
    <AuthContext.Provider value={values}>
      {children}
    </AuthContext.Provider>
  )
}
