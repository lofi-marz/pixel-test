import { Payload, Result } from "@/types";
import { objectToFormData } from "@/utils/forms";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useTransition,
  useActionState,
  useEffect,
  useCallback,
  FormEvent,
} from "react";
import { useForm } from "react-hook-form";
import z, { ZodRawShape, ZodObject } from "zod/v3";

/**
 * Combines React 19's useTransition and react-hook-form for form management with server actions.
 */
export function useActionForm<T extends Result | null, U extends ZodRawShape>({
  action,
  schema,
  defaultValues,
}: {
  action: (prevState: T | null, formData: FormData) => Promise<T | null>;
  schema: ZodObject<U>;
  defaultValues: Required<
    NonNullable<Parameters<typeof useForm<z.infer<typeof schema>>>[0]>
  >["defaultValues"];
}) {
  const [pending, startTransition] = useTransition();
  const [state, formAction] = useActionState(action, null);
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues,
  });
  useEffect(() => {
    if (state && !state.success) {
      form.setError("root", {
        type: "serverError",
        message: state.error,
      });
    }
  }, [form, state]);

  const handleSubmit = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    form.handleSubmit((data) =>
      startTransition(async () => {
        formAction(objectToFormData(data));
      }),
    )(e);
  }, []);
  const rootMessage = form.formState.errors?.root?.message;
  const success = state?.success && form.formState.isSubmitSuccessful;

  return {
    form,
    startTransition,
    formAction,
    pending,
    handleSubmit,
    rootMessage,
    success,
  };
}
