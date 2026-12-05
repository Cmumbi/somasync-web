
"use server";

import { createClient } from "@/lib/supabase/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export type RegisterState = {
  error?: string;
};

function isAtLeast18(dateOfBirth: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) {
    return false;
  }

  const dob = new Date(`${dateOfBirth}T00:00:00.000Z`);

  if (
    Number.isNaN(dob.getTime()) ||
    dob.toISOString().slice(0, 10) !== dateOfBirth
  ) {
    return false;
  }

  const today = new Date();

  let age = today.getUTCFullYear() - dob.getUTCFullYear();

  const monthDifference = today.getUTCMonth() - dob.getUTCMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 &&
      today.getUTCDate() < dob.getUTCDate())
  ) {
    age--;
  }

  return age >= 18;
}

export async function registerUser(
  _previousState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  const fullName = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(
    formData.get("confirm_password") ?? ""
  );
  const dateOfBirth = String(
    formData.get("date_of_birth") ?? ""
  );

  if (!fullName || fullName.length > 100) {
    return { error: "Please enter a valid full name." };
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  if (password.length < 8) {
    return { error: "Your password must contain at least 8 characters." };
  }

  if (password !== confirmPassword) {
    return { error: "Your passwords do not match." };
  }

  if (!isAtLeast18(dateOfBirth)) {
    return {
      error: "You must be at least 18 years old to join SomaSync.",
    };
  }

  const requestHeaders = await headers();

  const origin =
    requestHeaders.get("origin") ??
    `${requestHeaders.get("x-forwarded-proto") ?? "http"}://${requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000"}`;

  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        date_of_birth: dateOfBirth,
      },
      emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
    },
  });

  if (error) {
    if (error.message.toLowerCase().includes("at least 18")) {
      return {
        error: "You must be at least 18 years old to join SomaSync.",
      };
    }

    return {
      error: error.message,
    };
  }

  redirect("/check-email");
}
