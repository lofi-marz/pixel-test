import z from "zod/v3";
import { loginFormSchema } from "./schemas";

export type LoginFormSchema = z.infer<typeof loginFormSchema>;
