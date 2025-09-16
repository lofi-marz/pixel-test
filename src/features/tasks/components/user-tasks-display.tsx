import { toast } from "sonner";
import { getUserTasks } from "../api";
import { TasksDisplay } from "./tasks-display";

export async function UserTasksDisplay() {
  const userTasks = await getUserTasks().then((res) => {
    if (res.success) return res.data;
    toast.error(res.error || "Failed to load user tasks");
    return [];
  });
  return <TasksDisplay tasks={userTasks} />;
}
