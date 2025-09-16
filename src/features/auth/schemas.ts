import { actionClient } from "@/lib/safe-action";
import { returnValidationErrors } from "next-safe-action";
import z from "zod/v3";
import { gqlFetch } from "../graphql/api";
import { loginUserMutation } from "../tasks/graphql/mutations/user";
import { getFragmentData } from "@/gql";
import { userFragment } from "../tasks/graphql/fragments/user";

export const loginFormSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(4, "Password must be at least 4 characters"),
});

export const verifyFormSchema = z.object({
  email: z.string().email("Invalid email address"),
  code: z
    .string()
    .min(6, "OTP must be at least 6 characters")
    .max(6, "OTP must be at most 6 characters"),
});

export const accessTokenSchema = z.object({
  accessToken: z.string(),
  expiresAt: z.string().nullable(),
});
