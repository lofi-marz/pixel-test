import { Button } from "@/components/ui/button";
import { getPublicTasks, getUserTasks } from "@/features/tasks/api";
import { TaskList, TaskListItem } from "@/features/tasks/components/task-list";
import { TaskStatusLinks } from "@/features/tasks/components/task-status-links";
import { TasksBoard } from "@/features/tasks/components/tasks-board";
import { TasksPageContent } from "@/features/tasks/components/tasks-page-content";
import {
  DEFAULT_TASKS_LIMIT,
  STATUS_SLUG_TASK_MAP,
  TASK_STATUS_SLUGS,
} from "@/features/tasks/consts";
import { taskStatusToLabel } from "@/features/tasks/utils";
import Link from "next/link";

export default async function AdminPage({
  params,
}: {
  params: Promise<{ status?: string[] }>;
}) {
  const statusParam = await params.then((p) => p.status?.[0]);
  const statusSlug = TASK_STATUS_SLUGS.includes(statusParam as any)
    ? (statusParam as (typeof TASK_STATUS_SLUGS)[number])
    : undefined;
  const parsedStatus = statusParam
    ? STATUS_SLUG_TASK_MAP[statusParam as (typeof TASK_STATUS_SLUGS)[number]]
    : undefined;
  const res = await getUserTasks();
  if (!res.success) {
    return <div>Error: {res.error}</div>;
  }
  const tasks = res.data;
  return <TasksPageContent tasks={tasks} statusSlug={statusSlug} />;
}
