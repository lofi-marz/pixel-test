"use server";
import { loginFormSchema } from "../schemas";
import { getFragmentData } from "@/gql";
import { userFragment } from "@/features/tasks/graphql/fragments/user";
import { loginUserMutation } from "@/features/tasks/graphql/mutations/user";
import { gqlFetch, isGraphQLError } from "@/features/graphql/api";
import { AsyncResult, Result } from "@/types";
import { cookies } from "next/headers";

/**
 * Logs in the user with a given email and password, and sets the access token in cookies.
 */
export async function loginAction(
  prevState: Result | null,
  formData: FormData,
): AsyncResult {
  try {
    const parseResult = loginFormSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });
    if (!parseResult.success) {
      throw new Error("Invalid input");
    }
    const { email, password } = parseResult.data;
    const res = await gqlFetch({
      query: loginUserMutation,
      variables: { email, password },
    });
    const userFragmentData = res.body?.login?.user;
    const user = userFragmentData
      ? getFragmentData(userFragment, userFragmentData)
      : null;
    if (user) {
      const token = user.token;
      if (!token) throw new Error("No token returned");
      (await cookies()).set("accessToken", token);
      return { success: true };
    }
    throw new Error("Invalid credentials");
  } catch (error) {
    console.log("Server Error:", error);
    if (isGraphQLError(error)) {
      return { success: false, error: error.message };
    }
    return { success: false, error: "Something went wrong" };
  }
}
