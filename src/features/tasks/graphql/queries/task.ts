import { graphql } from "@/gql";

export const getPublicTasksQuery = graphql(`
  query TaskList($skip: Int, $limit: Int) {
    taskList(skip: $skip, limit: $limit) {
      _id
      description
    }
  }
`);
