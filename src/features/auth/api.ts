import { cookies } from "next/headers";
import { gqlFetch } from "../graphql/api";
import { getCurrentUserQuery } from "../tasks/graphql/queries/user";
import { getFragmentData } from "@/gql";
import { userFragment } from "../tasks/graphql/fragments/user";

/**
 * Fetches the currently authenticated user's details using the access token stored in cookies.
 */
export async function getCurrentUser() {
  try {
    const token = (await cookies()).get("accessToken")?.value;
    if (!token) return null;
    const res = await gqlFetch({
      query: getCurrentUserQuery,
      headers: { Authorization: token },
    });
    if (res.body?.currentUser?.user) {
      return getFragmentData(userFragment, res.body.currentUser.user);
    }
    return null;
  } catch (error) {
    console.error("Error fetching current user:", error);
    return null;
  }
}
