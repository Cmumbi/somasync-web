import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function SupabaseTestPage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getSession();

  return (
    <main className="min-h-screen bg-white p-10 text-slate-900">
      <h1 className="text-3xl font-bold">SomaSync Backend Test</h1>

      {error ? (
        <p className="mt-4 text-red-600">
          Connection error: {error.message}
        </p>
      ) : (
        <p className="mt-4 text-green-700">
          Supabase client initialized successfully.
        </p>
      )}

      <p className="mt-2 text-sm text-slate-500">
        {data.session ? "Authenticated session found." : "No active user session."}
      </p>
    </main>
  );
}