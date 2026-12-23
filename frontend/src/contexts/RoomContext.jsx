import { RoomContext } from "./Context"

export default function RoomProvider({children}) {
  const values = {}
  return (
    <RoomContext.Provider value={values}>
      {children}
    </RoomContext.Provider>
  )
}
