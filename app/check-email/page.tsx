
import Link from "next/link";

export default function CheckEmailPage() {
  return (
    <main className="min-h-screen bg-[#F8F7FC] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md text-center">

        <Link href="/" className="text-3xl font-bold text-purple-700">
          SomaSync<span className="text-purple-400">.</span>
        </Link>

        <div className="mt-10 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 text-3xl">
            ✉️
          </div>

          <h1 className="mt-6 text-2xl font-bold text-gray-900">
            Check your email
          </h1>

          <p className="mt-4 leading-7 text-gray-600">
            We've sent you a verification link. Open the email and click the
            link to verify your address and activate your SomaSync account.
          </p>

          <p className="mt-4 text-sm text-gray-500">
            If you don't see the email, check your spam or junk folder.
          </p>

          <Link
            href="/login"
            className="mt-8 inline-flex w-full items-center justify-center rounded-lg bg-purple-700 px-5 py-3 font-semibold text-white transition hover:bg-purple-800"
          >
            Go to login
          </Link>

        </div>

        <Link
          href="/"
          className="mt-6 inline-block text-sm text-gray-500 hover:text-purple-700"
        >
          ← Back to home
        </Link>

      </div>
    </main>
  );
}
