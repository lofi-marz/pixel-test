import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod/v3";
const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
export function SignInForm() {}
