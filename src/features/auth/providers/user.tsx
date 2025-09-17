"use client";
import { User } from "@/gql/graphql";
import { createContext, PropsWithChildren, useContext } from "react";

const UserContext = createContext<User | null>(null);
export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}

export function UserProvider({
  user,
  children,
}: { user: User | null } & PropsWithChildren) {
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
}
