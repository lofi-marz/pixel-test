import { useFormState } from "react-dom";
import { updateTaskUserAction } from "../actions";
import { useActionState, useCallback, useEffect, useTransition } from "react";
import { toast } from "sonner";

/**
 * Hook to update the user assigned to a task using a server action.
 */
export function useUpdateTaskUser({
  userId,
  taskId,
}: {
  userId: string;
  taskId: string;
}) {
  const [state, formAction] = useActionState(updateTaskUserAction, null);
  const [pending, startTransition] = useTransition();
  const actionWithParams = formAction.bind(null, { userId, taskId });
  const updateTaskUser = useCallback(async () => {
    startTransition(() => actionWithParams());
  }, [actionWithParams]);
  useEffect(() => {
    if (!state) return;
    if (state.success) {
      toast.success("Task assigned successfully");
    } else {
      toast.error(state?.error || "Failed to assign task");
    }
  }, [state]);
  console.log("message", state);
  return { updateTaskUser, state, pending };
}
