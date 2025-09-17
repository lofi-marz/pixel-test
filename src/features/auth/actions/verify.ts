"use server";
import { loginFormSchema, verifyFormSchema } from "../schemas";
import { getFragmentData } from "@/gql";
import { userFragment } from "@/features/tasks/graphql/fragments/user";
import {
  loginUserMutation,
  verifyUserMutation,
} from "@/features/tasks/graphql/mutations/user";
import { gqlFetch, isGraphQLError } from "@/features/graphql/api";
import { ActionResult, Payload, Result } from "@/types";
import { LoginMutation, VerifyCodeMutation } from "@/gql/graphql";
import { redirect } from "next/navigation";

/**
 * Verifies the OTP sent to a user's email during registration.
 */
export async function verifyAction(
  prevState: Result<Payload<VerifyCodeMutation>> | null,
  formData: FormData,
): ActionResult<VerifyCodeMutation> {
  try {
    const parseResult = verifyFormSchema.safeParse({
      email: formData.get("email"),
      code: formData.get("code"),
    });
    if (!parseResult.success) {
      throw new Error("Invalid input");
    }
    const { email, code } = parseResult.data;
    const res = await gqlFetch({
      query: verifyUserMutation,
      variables: { email, code },
    });
    if (!res.body?.verifyCode?.success) {
      throw new Error("Failed to validate OTP");
    }
  } catch (error) {
    console.log("Server Error:", error);
    if (isGraphQLError(error)) {
      return { success: false, error: error.message };
    }
    return { success: false, error: "Something went wrong" };
  }
  redirect("/");
}
