
"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type OnboardingState = {
  error?: string;
};

const legacyTimezones: Record<string, string> = {
  Nairobi: "Africa/Nairobi",
  Kampala: "Africa/Kampala",
  "Dar es Salaam": "Africa/Dar_es_Salaam",
  Kigali: "Africa/Kigali",
};

function normalizeTimezone(value: string): string {
  return legacyTimezones[value] || value;
}

function isValidTimezone(value: string): boolean {
  try {
    new Intl.DateTimeFormat("en", {
      timeZone: value,
    });

    return true;
  } catch {
    return false;
  }
}

export async function saveAboutYou(
  _previousState: OnboardingState,
  formData: FormData
): Promise<OnboardingState> {
  const country = String(formData.get("country") ?? "").trim();

  const submittedTimezone = String(
    formData.get("timezone") ?? ""
  ).trim();

  const bio = String(formData.get("bio") ?? "").trim();

  if (!country || country.length > 100) {
    return {
      error: "Please enter a valid country.",
    };
  }

  if (!submittedTimezone || submittedTimezone.length > 100) {
    return {
      error: "Please select a valid time zone.",
    };
  }

  const timezone = normalizeTimezone(submittedTimezone);

  if (!isValidTimezone(timezone)) {
    return {
      error: "Please select a valid time zone from the list.",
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
