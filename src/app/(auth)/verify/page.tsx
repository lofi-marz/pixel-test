import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SignInForm } from "@/features/auth/components/sign-in-form";

export default function VerifyPage() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>Verify</CardHeader>
      <CardContent>
        <VerifyPage />
      </CardContent>
    </Card>
  );
}
