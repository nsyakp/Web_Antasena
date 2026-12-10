import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Admin Sign In", robots: { index: false, follow: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams;
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink p-6">
      <div className="w-full max-w-sm border-t-[3px] border-accent bg-white p-8">
        <h1 className="mb-1 text-2xl font-light text-ink">Sign in to CMS</h1>
        <p className="mb-6 text-sm text-muted">Use your admin email and password.</p>
        <LoginForm from={from ?? ""} />
      </div>
    </div>
  );
}
