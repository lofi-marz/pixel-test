import { graphql } from "@/gql";

export const getPublicTasksQuery = graphql(`
  query TaskList($filter: FilterFindManyTaskInput, $skip: Int, $limit: Int) {
    taskList(filter: $filter, skip: $skip, limit: $limit) {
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

export const getPublicTaskCountQuery = graphql(`
  query TaskList($filter: FilterFindManyTaskInput, $skip: Int, $limit: Int) {
    taskList(filter: $filter, skip: $skip, limit: $limit) {
      ...Task
    }
  }
`);
