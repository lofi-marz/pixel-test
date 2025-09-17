import { Result } from "@/types";
import { gqlFetch } from "../graphql/api";
import { getPublicTasksQuery, getUserTasksQuery } from "./graphql/queries/task";
import { Task } from "./types";
import { getFragmentData } from "@/gql";
import { taskFragment } from "./graphql/fragments/task";
import { cookies } from "next/headers";
import { getCurrentUser } from "../auth/api";
import { TAGS } from "./consts";
import { EnumTaskStatus } from "@/gql/graphql";

export async function getPublicTasks({
  offset = 0,
  limit = 10,
  status,
}: {
  offset?: number;
  limit?: number;
  status?: EnumTaskStatus | null;
} = {}): Promise<Result<Task[]>> {
  try {
    const res = await gqlFetch({
      query: getPublicTasksQuery,
      variables: { skip: offset, limit, filter: { status } },
      tags: [TAGS.tasks],
    }).then((res) => res.body);
    if (res?.taskList) {
      return {
        success: true,
        data: res.taskList.map((t) => {
          const task = getFragmentData(taskFragment, t);
          return {
            id: task._id,
            title: task.title,
            description: task.description ?? null,
            status: task.status ?? null,
          };
        }),
      };
    }
    return { success: false, error: "No tasks found" };
  } catch (error) {}
  return { success: false, error: "Failed to fetch tasks" };
}

export async function getUserTasks(): Promise<Result<Task[]>> {
  try {
    const token = (await cookies()).get("accessToken")?.value;
    const user = await getCurrentUser();
    if (!token) throw new Error("No access token");
    if (!user) throw new Error("No user found");
    const res = await gqlFetch({
      query: getUserTasksQuery,
      variables: { userId: user._id },
      headers: { Authorization: token },
      tags: [TAGS.userTasks],
    });
    if (res.body?.getUserTasks) {
      return {
        success: true,
        data: res.body.getUserTasks
          .filter((t) => t !== null)
          .map((t) => {
            const task = getFragmentData(taskFragment, t);
            return {
              id: task._id,
              title: task.title,
              description: task.description ?? null,
              status: task.status ?? null,
            };
          }),
      };
    }
    return { success: false, error: "No tasks found" };
  } catch (error) {
    console.error("Error fetching current user:", error);
    return { success: false, error: "Failed to fetch tasks" };
  }
}
