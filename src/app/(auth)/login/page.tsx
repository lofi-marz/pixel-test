import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SignInForm } from "@/features/auth/components/sign-in-form";

export default function LoginPage() {
  return (
    <Card className="w-96">
      <CardHeader>Sign In</CardHeader>
      <CardContent>
        <SignInForm />
      </CardContent>
    </Card>
  );
}
