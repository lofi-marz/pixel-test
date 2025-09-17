"use client";
import { loginAction } from "../actions/login";
import { loginFormSchema } from "../schemas";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { useActionForm } from "../hooks/use-action-form";
import { useEffect } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Loader } from "lucide-react";

//TODO: Task requirements just mentioned sign-in, but more would be needed, e.g. sign up, verify

export function SignInForm() {
  const router = useRouter();
  const { form, formAction, pending, success, handleSubmit } = useActionForm({
    action: loginAction,
    schema: loginFormSchema,
    defaultValues: { email: "", password: "" },
  });
  useEffect(() => {
    if (success) {
      toast.success("Logged in successfully");
      form.reset();
      router.push("/tasks/admin");
    }
  }, [success]);
  return (
    <Form {...form}>
      <form
        action={formAction}
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-4"
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Email" {...field} />
              </FormControl>
              <FormDescription>Your email</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input placeholder="Password" {...field} type="password" />
              </FormControl>
              <FormDescription>Your password</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">
          {pending ? <Loader className="animate-spin" /> : "Submit"}
        </Button>
        <div>{form.formState.errors?.root?.message}</div>
      </form>
    </Form>
  );
}
