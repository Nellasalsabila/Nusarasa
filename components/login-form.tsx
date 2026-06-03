"use client";
import { SubmitEvent, useState } from "react";
import { toast } from "sonner";
import { parseResponseMessage, setCookie } from "@/lib/helper";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

//menyimpan state data yang bisa berubah
export function LoginForm(props: React.ComponentProps<"div">) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // navigasi halaman
  const router = useRouter();

  // fungsi utama proses login
  async function handleLogin(event: SubmitEvent<HTMLFormElement>) {
    //mencegah browser melakukan refresh saat tombol login ditekan.
    event.preventDefault();
    // Mengambil URL backend

    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/login`;

      const requestData = {
        email,
        password,
      };

      console.log("URL:", url);
      //Mengirim request login ke server.
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      console.log("Response:", response);

      const responseData = await response.json();

      console.log("Response Data:", responseData);
      //memproses pesan dari backend
      const message = await parseResponseMessage(
        responseData?.message || "Login gagal",
      );

      if (!response.ok) {
        toast.warning(message, {
          className: "bg-yellow-500",
        });
        return;
      }
      // mengambil token
      const token = responseData?.token as string;

      if (!token) {
        toast.error("Token tidak ditemukan");
        return;
      }
      //menyimpan cookie
      await setCookie("token", token);
      localStorage.setItem("user", JSON.stringify(responseData.user));
      // notif
      toast.success(message, {
        className: "bg-green-100 text-green-500",
      });

      const role = responseData?.user?.role;
      // masuk berdasarkan role

      if (role === "ADMIN") {
        router.replace("/admin/home");
      } else if (role === "KASIR") {
        router.replace("/kasir/home");
      } else {
        router.replace("/customer/home");
      }
    } catch (error) {
      console.error("LOGIN ERROR:", error);

      toast.error("Something went wrong", {
        className: "bg-rose-500",
      });
    }
  }

  return (
    <div
      {...props}
      className="min-h-screen flex items-start justify-center px-4 py-8 "
    >
      <div className="w-full max-w-7xl p-4 md:p-5">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-center">
          <div className="relative h-[300px] md:h-[420px] lg:h-[500px] ">
            <img
              src="/login.jpg"
              alt="login"
              className="w-full h-full object-cover rounded-3xl sha"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent " />
          </div>
          <div className="px-2 md:px-6 lg:px-8 py-4 ">
            <div className="mb-8 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-[#810B38] leading-tight">
                Welcome Back
              </h1>

              <p className="text-[#541A1A]/60 mt-3 text-sm md:text-base">
                Login to continue your culinary journey
              </p>
            </div>

            {/* form */}
            <form onSubmit={handleLogin}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 border-[#541A1A]"
                  />
                </Field>
                <Field>
                  <div className="flex items-center">
                    <FieldLabel htmlFor="password">Password</FieldLabel>

                    <a
                      href="#"
                      className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>

                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-11 border-[#541A1A] pr-10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#541A1A]/60 hover:text-[#810B38]"
                    ></button>
                  </div>
                </Field>
                <Field>
                  <Button
                    type="submit"
                    className="h-11 rounded-xl bg-[#810B38] hover:bg-[#6A082E] text-white cursor-pointer"
                  >
                    Login
                  </Button>

                  <FieldDescription className="text-center">
                    Don&apos;t have an account? <a href="/signup">Sign up</a>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
