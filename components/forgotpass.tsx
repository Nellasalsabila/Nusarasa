"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import axios from "axios";

export default function ForgotPasswordPage({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleForgotPassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setLoading(true);

      //* prepare request *//
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/auth/forgot-password`;

      //* send request *//
      await axios.post(url, {
        email,
      });

      toast.success("Reset link sent to your email", {
        style: { background: "#810B38", color: "#F1E2D1" },
      });

      setEmail("");
    } catch (error) {
      console.log(error);

      toast.error("Failed to send reset link", {
        style: { background: "#541A1A", color: "#F1E2D1" },
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className={cn(
        "flex min-h-screen items-center justify-center bg-[#F1E2D1] p-4",
        className
      )}
      {...props}
    >
      <Card className="w-full max-w-md border-none shadow-2xl bg-white">
        
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-2xl font-bold text-[#810B38]">
            Forgot Password
          </CardTitle>

          <CardDescription className="text-[#541A1A]">
            Enter your email and we’ll send you a reset link
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleForgotPassword}>
            <FieldGroup className="space-y-4">

                <Field>
                    <FieldLabel className="text-[#541A1A]">
                    Email
                    </FieldLabel>

                    <Input
                    type="email"
                    placeholder="m@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="border-[#DCC3AA] focus:border-[#810B38]"
                    />
                </Field>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#810B38] hover:bg-[#541A1A] text-[#F1E2D1]"
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </Button>

              <p className="text-center text-sm text-[#541A1A]">
                Remember your password?{" "}
                <a href="/login" className="text-[#810B38] underline">
                  Sign in
                </a>
              </p>

            </FieldGroup>
          </form>
        </CardContent>

      </Card>
    </div>
  );
}