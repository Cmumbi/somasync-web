
"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type OnboardingState = {
  error?: string;
};

export async function saveAboutYou(
  _previousState: OnboardingState,
  formData: FormData
): Promise<OnboardingState> {
  const country = String(formData.get("country") ?? "").trim();
  const timezone = String(formData.get("timezone") ?? "").trim();
  const bio = String(formData.get("bio") ?? "").trim();

  if (!country || country.length > 100) {
    return {
      error: "Please enter a valid country.",
    };
  }

  if (!timezone || timezone.length > 100) {
    return {
      error: "Please enter a valid time zone.",
    };
  }

  if (bio.length > 300) {
    return {
      error: "Your bio must not exceed 300 characters.",
    };
  }

  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      country,
      timezone,
      bio: bio || null,
      onboarding_step: 2,
    })
    .eq("id", user.id);

  if (error) {
    return {
      error: "We couldn't save your details. Please try again.",
    };
  }

  redirect("/onboarding?step=2");
}
