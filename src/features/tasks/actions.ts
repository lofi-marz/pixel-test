"use server";

import { cookies } from "next/headers";
import { gqlFetch } from "../graphql/api";
import { updateTaskMutation } from "./graphql/mutations/task";
import { getCurrentUser } from "../auth/api";
import { ca } from "zod/v4/locales";
import { AsyncResult, Result } from "@/types";
import { revalidateTag } from "next/cache";
import { TAGS } from "./consts";

export async function updateTaskUserAction(
  prevState: unknown,
  {
    taskId,
    userId,
  }: {
    taskId: string;
    userId: string;
  },
): AsyncResult {
  try {
    const token = (await cookies()).get("accessToken")?.value;

    if (!token) throw new Error("No access token");

    const res = await gqlFetch({
      query: updateTaskMutation,
      variables: {
        record: { user_id: userId },
        userId,
        filter: { _id: taskId },
      },
    });

    revalidateTag(TAGS.tasks);
    revalidateTag(TAGS.userTasks);

    return { success: true };

    return { success: false, error: "Failed to update task" };
  } catch (error) {
    console.error("Error updating task:", error);
    return { success: false, error: "Failed to update task" };
  }
}
