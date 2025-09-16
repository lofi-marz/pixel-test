"use client";
import { loginAction } from "../actions/login";
import {
  FormEvent,
  useActionState,
  useCallback,
  useEffect,
  useTransition,
} from "react";
import { useForm } from "react-hook-form";
import { LoginFormSchema } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginFormSchema, verifyFormSchema } from "../schemas";
import { objectToFormData } from "@/utils/forms";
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
import { ZodObject, ZodRawShape } from "zod/v3";
import { start } from "repl";
import { useActionForm } from "../hooks/use-action-form";
import { verifyAction } from "../actions/verify";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";

export function VerifyForm() {
  const { form, formAction, pending, handleSubmit, } = useActionForm({
    action: verifyAction,
    schema: verifyFormSchema,
    defaultValues: { email: "", code: "" },
  });

  return (
    <Form {...form}>
      <form
        action={formAction}
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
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
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Code</FormLabel>
              <FormControl>
                <InputOTP maxLength={6} {...field}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </FormControl>
              <FormDescription>
                Please enter the one-time password sent to your email.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
        <div>{form.formState.errors?.root?.message}</div>
      </form>
    </Form>
  );
}
