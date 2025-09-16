import { graphql } from "@/gql";

export const userFragment = graphql(`
  fragment User on User {
    _id
    email
    first_name
    last_name
    token
  }
`);

export const permissionFragment = graphql(`
  fragment PermissionFragment on Permission {
    _id
    code
    createdAt
    description
    title
    updatedAt
  }
`);
