import { SignupForm } from "@/components/signup-form";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#f4f0eb] flex items-center justify-center p-4 md:p-8">

      <div className="w-full max-w-6xl">
      <SignupForm/>
      </div>

    </main>
  );
}