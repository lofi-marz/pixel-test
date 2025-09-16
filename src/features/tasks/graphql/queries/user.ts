import { graphql } from "@/gql";

export const checkEmailExistsQuery = graphql(`
  query CheckEmailExists($email: String) {
    checkEmailExists(email: $email) {
      _id
    }
  }
`);

export const getCurrentUserQuery = graphql(`
  query CurrentUser {
    currentUser {
      user {
        ...User
      }
    }
  }
`);
