
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logoutUser } from "@/app/dashboard/actions";

export const instant = false;

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, onboarding_completed")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile?.onboarding_completed) {
    redirect("/onboarding");
  }

  const fullName =
    profile.full_name ||
    user.user_metadata?.full_name ||
    "Learner";

  return (
    <main className="min-h-screen bg-[#F8F7FC]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold text-purple-700">
            SomaSync<span className="text-purple-400">.</span>
          </Link>

          <form action={logoutUser}>
            <button
              type="submit"
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Log out
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <section>
          <p className="text-sm font-medium text-purple-700">
            YOUR STUDY SPACE
          </p>

          <h1 className="mt-3 text-3xl font-bold text-gray-900">
            Welcome, {fullName}!
          </h1>

          <p className="mt-3 text-gray-600">
            Your next learning milestone starts here.
          </p>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="text-2xl">🤝</div>
            <h2 className="mt-4 text-lg font-semibold text-gray-900">
              Study Partners
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Find people pursuing similar learning goals.
            </p>
            <span className="mt-4 inline-block text-sm font-medium text-purple-400">
              Coming soon
            </span>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="text-2xl">📅</div>
            <h2 className="mt-4 text-lg font-semibold text-gray-900">
              Study Sessions
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Organise your study time and stay consistent.
            </p>
            <span className="mt-4 inline-block text-sm font-medium text-purple-400">
              Coming soon
            </span>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="text-2xl">🏆</div>
            <h2 className="mt-4 text-lg font-semibold text-gray-900">
              Challenges & Streaks
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Build habits and celebrate your progress.
            </p>
            <span className="mt-4 inline-block text-sm font-medium text-purple-400">
              Coming soon
            </span>
          </div>
        </section>

        <section className="mt-10 rounded-2xl bg-purple-700 p-8 text-white">
          <h2 className="text-xl font-semibold">
            Learn together. Stay accountable.
          </h2>
          <p className="mt-2 text-purple-100">
            SomaSync is your space to connect, study and achieve more.
          </p>
        </section>
      </div>
    </main>
  );
}
