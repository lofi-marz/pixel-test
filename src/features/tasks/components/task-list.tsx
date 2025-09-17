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
  return <ul className="flex flex-col gap-4">{children}</ul>;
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
        {pending ? <Loader className="animate-spin" /> : "Claim"}
      </Button>
    </form>
  );
}

//TODO: There is a lot more data in the back-end about tasks, with more time I would add more details here
//e.g. they could be organised by location, priority, due date, etc.

export function TaskListItem({ task }: { task: Task }) {
  const user = useUser();

  return (
    <li>
      <Card>
        <CardHeader>
          <CardTitle>{task.title}</CardTitle>
        </CardHeader>
        <CardContent>{task.description}</CardContent>
        <CardFooter className="flex justify-between gap-8">
          {task.user && <p>{task.user.firstName}</p>}
          {user && <AssignTaskButton taskId={task.id} userId={user._id} />}
        </CardFooter>
      </Card>
    </li>
  );
}
