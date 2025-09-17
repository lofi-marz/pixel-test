import { graphql } from "@/gql";

//We probably want some kind of check here to ensure a user can only update their own tasks
//But to add tasks to the current user, we'll leave it for now
export const updateTaskMutation = graphql(`
  mutation TaskEdit(
    $record: UpdateOneTaskInput!
    $filter: FilterUpdateOneTaskInput
  ) {
    taskEdit(record: $record, filter: $filter) {
      user_id {
        _id
      }
    }
  }
`);
