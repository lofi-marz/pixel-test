import { Result } from "@/types";
import { gqlFetch } from "../graphql/api";
import { getPublicTasksQuery } from "./graphql/queries/task";
import { Task } from "./types";

export async function getPublicTasks(
  { offset = 0, limit = 10 } = { offset: 0, limit: 10 }
): Promise<Result<Task[]>> {
  try {
    const res = await gqlFetch({
      query: getPublicTasksQuery,
      variables: { skip: offset, limit },
    }).then((res) => res.body);
    if (res?.taskList) {
      return {
        success: true,
        data: res.taskList.map((t) => ({
          id: t._id,
          title: t.title,
          description: t.description ?? null,
          status: t.status ?? null,
        })),
      };
    }
    return { success: false, error: "No tasks found" };
  } catch (error) {}
  return { success: false, error: "Failed to fetch tasks" };
}
