import { Card, CardHeader } from "@/components/ui/card";
import { getCurrentUser } from "@/features/auth/api";
import { gqlFetch } from "@/features/graphql/api";
import { getPublicTasks } from "@/features/tasks/api";
import { TasksDisplay } from "@/features/tasks/components/tasks-display";
import { UserTasksDisplay } from "@/features/tasks/components/user-tasks-display";
import { DEFAULT_TASKS_LIMIT } from "@/features/tasks/consts";
import { getPublicTasksQuery } from "@/features/tasks/graphql/queries/task";
import Image from "next/image";

export default async function Home(props: {
  searchParams?: Promise<{ offset?: string; limit?: string }>;
}) {
  const res = await getPublicTasks({ offset: 0, limit: DEFAULT_TASKS_LIMIT });
  if (!res.success) {
    return <div>Error: {res.error}</div>;
  }
  const tasks = res.data;
  const user = await getCurrentUser();
  return (
    <div className="w-full">
      <div>
        <h2>Public Tasks</h2>
        <TasksDisplay tasks={tasks} />
      </div>
      {user && (
        <div>
          <h2>My tasks</h2>
          <UserTasksDisplay />
        </div>
      )}
    </div>
  );
}
