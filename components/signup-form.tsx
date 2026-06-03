"use client";
import { SubmitEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useRouter } from "next/navigation";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  /*preparing state for each input*/

  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  async function handleRegister(event: SubmitEvent<HTMLFormElement>) {
    try {
      event.preventDefault();

      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/register`;

      const payload = {
        name,
        email,
        password,
        role,
      };

      console.log("ROLE:", role);
      console.log("PAYLOAD:", payload);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const responseData = await response.json();

      const message =
        typeof responseData?.message === "string"
          ? responseData.message
          : "Register failed";

      if (!response.ok) {
        toast.error(message);
        return;
      }

      toast.success(message);

      router.replace("/login");
    } catch (error) {
      console.error(error);

      toast.error("Register failed");
    }
  }

  return (
    <div
      {...props}
      className="min-h-screen flex items-start justify-center px-6 py-15 "
    >
      <div className="w-full max-w-7xl grid lg:grid-cols-2">
        <div className="relative h-[300px] md:h-[420px] lg:h-[500px] rounded-[28px] overflow-hidden shadow-lg">
          <img
            src="/signup.jpg"
            alt="signup"
            className="w-full h-full object-cover shadow-xl"
          />
        </div>

        {/* RIGHT */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-[#541A1A] mb-8">
            Create Account
          </h2>

          <form onSubmit={handleRegister}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name" className="text-[#541A1A]">
                  Full Name
                </FieldLabel>

                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  required
                  className="h-11 border-[#541A1A]"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="email" className="text-[#541A1A]">
                  Email
                </FieldLabel>

                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  className="h-11 border-[#541A1A]"
                />
              </Field>

              <Field>
                <Field className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="password" className="text-[#541A1A]">
                      Password
                    </FieldLabel>

                    <Input
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      id="password"
                      type="password"
                      required
                      className="h-8 border-[#541A1A]"
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="role" className="text-[#541A1A]">
                      Pilih Role
                    </FieldLabel>

                    <Select
                      value={role}
                      onValueChange={(value) => setRole(value)}
                    >
                      <SelectTrigger className="h-11 border-[#541A1A]">
                        <SelectValue placeholder="Pilih Role" />
                      </SelectTrigger>

                      <SelectContent className="rounded-xl border-[#541A1A]">
                        <SelectItem value="ADMIN">Admin</SelectItem>

                        <SelectItem value="KASIR">Kasir</SelectItem>

                        <SelectItem value="CUSTOMER">Customer</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </Field>

                <FieldDescription className="text-[#541A1A]/60">
                  Must be at least 8 characters long.
                </FieldDescription>
              </Field>

              <Field>
                <Button
                  type="submit"
                  className="h-11 rounded-xl bg-[#810B38] hover:bg-[#6A082E] text-white cursor-pointer"
                >
                  Create Account
                </Button>

                <FieldDescription className="text-center text-[#541A1A]/70">
                  Already have an account?
                  <a
                    href="/login"
                    className="ml-1 text-[#810B38] font-semibold hover:underline cursor-pointer"
                  >
                    Sign in
                  </a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </div>
      </div>
    </div>
  );
}
