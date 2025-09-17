import { getCurrentUser } from "@/features/auth/api";
import { UserProvider } from "@/features/auth/providers/user";
import { User } from "@/gql/graphql";

import { PropsWithChildren } from "react";

export async function Providers({ children }: PropsWithChildren) {
  const user = await getCurrentUser();
  return <UserProvider user={user as User}>{children}</UserProvider>;
}
