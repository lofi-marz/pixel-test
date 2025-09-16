import { graphql } from "@/gql";

export const getPublicTasksQuery = graphql(`
  query TaskList($skip: Int, $limit: Int) {
    taskList(skip: $skip, limit: $limit) {
      ...Task
    }
  }
`);

export const getUserTasksQuery = graphql(`
  query GetUserTasks($userId: ID) {
    getUserTasks(user_id: $userId) {
      ...Task
    }
  }
`);
