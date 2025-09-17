"use client";
import { PropsWithChildren } from "react";
import { Task } from "../types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useUser } from "@/features/auth/providers/user";
import { useUpdateTaskUser } from "../hooks/use-update-task-user";
import { Loader } from "lucide-react";

export function TaskList({ children }: PropsWithChildren) {
  return <ul className="flex flex-col gap-2">{children}</ul>;
}

function AssignTaskButton({
  taskId,
  userId,
}: {
  taskId: string;
  userId: string;
}) {
  const { updateTaskUser, pending } = useUpdateTaskUser({ taskId, userId });
  return (
    <form action={updateTaskUser}>
      <Button disabled={pending}>
        {pending ? <Loader className="animate-spin" /> : "Add"}
      </Button>
    </form>
  );
}
export function TaskListItem({ task }: { task: Task }) {
  const user = useUser();

  return (
    <li>
      <Card>
        <CardHeader>
          <CardTitle>{task.title}</CardTitle>
          {user && <AssignTaskButton taskId={task.id} userId={user._id} />}
        </CardHeader>
        <CardContent>{task.description}</CardContent>
        <CardFooter>{task.user && task.user.firstName}</CardFooter>
      </Card>
    </li>
  );
}
