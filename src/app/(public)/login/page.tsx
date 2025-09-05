import { LoginForm } from "@/components/loginForm";

export default async function LoginPage() {
  return (
    <main className="w-full p-5">
      <h1 className="font-bold text-2xl">Login Page</h1>
      <section>
        <LoginForm />
      </section>
    </main>
  );
}
