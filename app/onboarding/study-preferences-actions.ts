
"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type StudyPreferencesState = {
  error?: string;
};

const allowedStudyStyles = [
  "focused",
  "discussion",
  "problem_solving",
  "mixed",
];

const allowedCollaborationPreferences = [
  "one_on_one",
  "small_group",
  "either",
];

const allowedDurations = [25, 45, 60, 90, 120];

export async function saveStudyPreferences(
  _previousState: StudyPreferencesState,
  formData: FormData
): Promise<StudyPreferencesState> {
  const preferredLanguage = String(
    formData.get("preferred_language") ?? ""
  ).trim();

  const studyStyle = String(
    formData.get("study_style") ?? ""
  );

  const collaborationPreference = String(
    formData.get("collaboration_preference") ?? ""
  );

  const sessionDuration = Number(
    formData.get("preferred_session_duration")
  );

  if (
    !preferredLanguage ||
    preferredLanguage.length > 50
  ) {
    return {
      error: "Please enter a valid preferred language.",
    };
  }

  if (!allowedStudyStyles.includes(studyStyle)) {
    return {
      error: "Please select a valid study style.",
    };
  }

  if (
    !allowedCollaborationPreferences.includes(
      collaborationPreference
    )
  ) {
    return {
      error: "Please select a valid collaboration preference.",
    };
  }

  if (!allowedDurations.includes(sessionDuration)) {
    return {
      error: "Please select a valid session duration.",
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
    .from("study_preferences")
    .upsert(
      {
        user_id: user.id,
        preferred_language: preferredLanguage,
        study_style: studyStyle,
        collaboration_preference: collaborationPreference,
        preferred_session_duration: sessionDuration,
      },
      {
        onConflict: "user_id",
      }
    );

  if (error) {
    return {
      error: "We couldn't save your study preferences. Please try again.",
    };
  }

  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      onboarding_step: 4,
    })
    .eq("id", user.id);

  if (profileError) {
    return {
      error: "Your preferences were saved, but we couldn't update your onboarding progress.",
    };
  }

  redirect("/onboarding?step=4");
}
