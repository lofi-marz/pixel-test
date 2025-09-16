import { graphql } from "@/gql";

export const loginUserMutation = graphql(`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      unReadMessages
      user {
        ...User
      }
    }
  }
`);

export const verifyUserMutation = graphql(`
  mutation VerifyCode($code: String, $email: String) {
    verifyCode(code: $code, email: $email) {
      code
      success
    }
  }
`);
