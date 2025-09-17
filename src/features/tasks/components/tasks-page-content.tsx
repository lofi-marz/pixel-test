import { STATUS_SLUG_TASK_MAP } from "../consts";
import { Task, TaskStatusSlug } from "../types";
import { taskStatusToLabel } from "../utils";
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
      <div className="flex w-full flex-col gap-8">
        <TaskStatusLinks statusSlug={statusSlug} />
        <div>
          <h2>{taskStatusToLabel(STATUS_SLUG_TASK_MAP[statusSlug])}</h2>
          <TaskList>
            {tasks.map((t) => (
              <TaskListItem key={t.id} task={t} />
            ))}
          </TaskList>
        </div>
      </div>
    );
  return (
    <div className="w-full">
      <TaskStatusLinks statusSlug={statusSlug} />
      <TasksBoard tasks={tasks} />
    </div>
  );
}
