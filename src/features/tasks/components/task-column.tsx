import { Task } from "../types";
import { TaskList, TaskListItem } from "./task-list";

/**
 * Renders a column of tasks with a title.
 */
export function TaskColumn({
  title,
  tasks,
}: {
  title?: string;
  tasks: Task[];
}) {
  return (
    <div className="flex flex-col gap-4 p-4">
      {title && <h2>{title}</h2>}
      <TaskList>
        {tasks.length === 0 ? (
          <div>No tasks</div>
        ) : (
          tasks.map((t) => <TaskListItem key={t.id} task={t} />)
        )}
      </TaskList>
    </div>
  );
}
