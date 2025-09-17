import { Button } from "@/components/ui/button";
import { getPublicTasks } from "@/features/tasks/api";
import { TaskList, TaskListItem } from "@/features/tasks/components/task-list";
import { TasksDisplay } from "@/features/tasks/components/tasks-display";
import {
  TasksTabContent,
  TasksTabs,
} from "@/features/tasks/components/tasks-tabs";
import {
  DEFAULT_TASKS_LIMIT,
  STATUS_SLUG_TASK_MAP,
  TASK_STATUS_SLUGS,
} from "@/features/tasks/consts";
import { taskStatusToLabel } from "@/features/tasks/utils";
import Link from "next/link";
import { ta } from "zod/v4/locales";

export default async function TasksPage({
  params,
}: {
  params: Promise<{ status?: string[] }>;
}) {
  const status = await params.then((p) => p.status?.[0]);
  const parsedStatus = status
    ? STATUS_SLUG_TASK_MAP[status as (typeof TASK_STATUS_SLUGS)[number]]
    : undefined;
  const res = await getPublicTasks({
    offset: 0,
    limit: DEFAULT_TASKS_LIMIT,
    status: parsedStatus === "UNKNOWN" ? null : parsedStatus,
  });
  if (!res.success) {
    return <div>Error: {res.error}</div>;
  }
  const tasks = res.data;
  if (parsedStatus)
    return (
      <div className="flex w-full flex-col gap-8">
        <div className="flex flex-row gap-4">
          <Button asChild variant={status ? "outline" : "default"}>
            <Link href={`/tasks`}>All Tasks</Link>
          </Button>
          {TASK_STATUS_SLUGS.map((slug) => (
            <Button
              asChild
              variant={slug === status ? "default" : "outline"}
              key={slug}
            >
              <Link href={`/tasks/${slug}`}>
                {taskStatusToLabel(STATUS_SLUG_TASK_MAP[slug])}
              </Link>
            </Button>
          ))}
        </div>
        <div>
          <h2>{taskStatusToLabel(parsedStatus)}</h2>
          <TaskList key={status}>
            {tasks.map((t) => (
              <TaskListItem key={t.id} task={t} />
            ))}
          </TaskList>
        </div>
      </div>
    );
  return <TasksDisplay tasks={tasks} />;
}
