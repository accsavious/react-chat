import { createContext } from "react";

// This exists to prevent the fast-refresh issue
export const AuthContext = createContext(null);
export const ChatContext = createContext(null);
export const RoomContext = createContext(null);
