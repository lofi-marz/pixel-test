import { STATUS_SLUG_TASK_MAP } from "../consts";
import { Task, TaskStatusSlug } from "../types";
import { taskStatusToLabel } from "../utils";
import { TaskColumn } from "./task-column";
import { TaskList, TaskListItem } from "./task-list";
import { TaskStatusLinks } from "./task-status-links";
import { TasksBoard } from "./tasks-board";

export function TasksPageContent({
  tasks,
  statusSlug,
}: {
  tasks: Task[];
  statusSlug?: TaskStatusSlug;
}) {
  if (statusSlug)
    return (
      <div className="flex w-full flex-col gap-8 py-12">
        <TaskStatusLinks statusSlug={statusSlug} />
        <TaskColumn tasks={tasks} />
      </div>
    );
  return (
    <div className="flex w-full flex-col gap-8 py-12">
      <TaskStatusLinks statusSlug={statusSlug} />
      <TasksBoard tasks={tasks} />
    </div>
  );
}
