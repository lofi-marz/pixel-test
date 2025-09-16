import { cookies } from "next/headers";
import { gqlFetch } from "../graphql/api";
import { getCurrentUserQuery } from "../tasks/graphql/queries/user";

export async function getCurrentUser() {
  try {
    const token = (await cookies()).get("accessToken")?.value;
    if (!token) throw new Error("No access token");
    const res = await gqlFetch({
      query: getCurrentUserQuery,
      headers: { Authorization: token },
    });
    if (res.body?.currentUser?.user) {
      return res.body.currentUser.user;
    }
    return null;
  } catch (error) {
    console.error("Error fetching current user:", error);
    return null;
  }
}
