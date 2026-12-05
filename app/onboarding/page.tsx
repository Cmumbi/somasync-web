
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AboutYouForm from "@/app/onboarding/about-you-form";
import LearningGoalsForm from "@/app/onboarding/learning-goals-form";
import StudyPreferencesForm from "@/app/onboarding/study-preferences-form";
import AvailabilityForm from "@/app/onboarding/availability-form";

export const instant = false;

export default async function OnboardingPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select(
      "full_name, country, timezone, bio, onboarding_completed, onboarding_step"
    )
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile) {
    throw new Error("Unable to load your profile. Please try again.");
  }

  if (profile.onboarding_completed) {
    redirect("/dashboard");
  }

  // Step 1: About You
  if (profile.onboarding_step < 2) {
    return (
      <AboutYouForm
        fullName={profile.full_name}
        country={profile.country ?? ""}
        timezone={profile.timezone ?? ""}
        bio={profile.bio ?? ""}
      />
    );
  }

  // Step 2: Learning Goals
  if (profile.onboarding_step < 3) {
    const [
      { data: categories, error: categoriesError },
      { data: topics, error: topicsError },
      { data: catalogueGoals, error: goalsError },
      { data: existingGoals, error: existingGoalsError },
    ] = await Promise.all([
      supabase
        .from("learning_categories")
        .select("id, name")
        .eq("is_active", true)
        .order("name"),

      supabase
        .from("learning_topics")
        .select("id, category_id, name")
        .eq("is_active", true)
        .order("name"),

      supabase
        .from("learning_goals")
        .select("id, topic_id, name, goal_type, provider, description")
        .eq("is_active", true)
        .order("name"),

      supabase
        .from("user_learning_goals")
        .select(
          "learning_goal_id, custom_topic_id, custom_goal_name, custom_goal_type, custom_provider, custom_description, current_level, target_completion_date"
        )
        .eq("user_id", user.id),
    ]);

    if (
      categoriesError ||
      topicsError ||
      goalsError ||
      existingGoalsError
    ) {
      throw new Error(
        "Unable to load your learning goals. Please refresh and try again."
      );
    }

    return (
      <LearningGoalsForm
        categories={categories ?? []}
        topics={topics ?? []}
        catalogueGoals={catalogueGoals ?? []}
        existingGoals={existingGoals ?? []}
      />
    );
  }

  // Step 3: Study Preferences
  if (profile.onboarding_step < 4) {
    const { data: preferences, error: preferencesError } = await supabase
      .from("study_preferences")
      .select(
        "preferred_language, study_style, collaboration_preference, preferred_session_duration"
      )
      .eq("user_id", user.id)
      .maybeSingle();

    if (preferencesError) {
      throw new Error(
        "Unable to load your study preferences. Please try again."
      );
    }

    return (
      <StudyPreferencesForm
        existingPreferences={preferences}
      />
    );
  }

  // Step 4: Availability
  const { data: availability, error: availabilityError } = await supabase
    .from("user_availability")
    .select("day_of_week, start_time, end_time")
    .eq("user_id", user.id)
    .order("day_of_week")
    .order("start_time");

  if (availabilityError) {
    throw new Error(
      "Unable to load your availability. Please try again."
    );
  }

  return (
    <AvailabilityForm
      existingAvailability={availability ?? []}
    />
  );
}
