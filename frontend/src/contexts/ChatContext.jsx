import { ChatContext } from "./Context"

export default function ChatProvider({children}) {
  const values = {}
  return (
    <ChatContext.Provider value={values}>
      {children}
    </ChatContext.Provider>
  )
}
