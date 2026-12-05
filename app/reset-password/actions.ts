
"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type ResetPasswordState = {
  error?: string;
  success?: string;
};

export async function updatePassword(
  _previousState: ResetPasswordState,
  formData: FormData
): Promise<ResetPasswordState> {
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(
    formData.get("confirm_password") ?? ""
  );

  if (password.length < 8) {
    return {
      error: "Your password must contain at least 8 characters.",
    };
  }

  if (password !== confirmPassword) {
    return {
      error: "Your passwords do not match.",
    };
  }

  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return {
      error: "Your recovery session has expired. Please request a new password reset link.",
    };
  }

  const { error } = await supabase.auth.updateUser({
    password,
  });

  if (error) {
    return {
      error: "We couldn't update your password. Please try again.",
    };
  }

  await supabase.auth.signOut();

  redirect("/login?password=updated");
}
