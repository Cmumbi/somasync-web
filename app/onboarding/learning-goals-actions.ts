
"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type LearningGoalsState = {
  error?: string;
};

type SubmittedGoal = {
  type: "catalog" | "custom";
  learningGoalId?: string;
  topicId?: string;
  name?: string;
  goalType?: string;
  provider?: string;
  description?: string;
  currentLevel?: string;
  targetCompletionDate?: string;
};

const allowedGoalTypes = [
  "certification",
  "course",
  "degree",
  "examination",
  "skill",
  "other",
];

const allowedLevels = [
  "beginner",
  "intermediate",
  "advanced",
];

function validDate(value?: string): boolean {
  if (!value) return true;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

export async function saveLearningGoals(
  _previousState: LearningGoalsState,
  formData: FormData
): Promise<LearningGoalsState> {
  const rawGoals = String(formData.get("goals") ?? "");

  let goals: SubmittedGoal[];

  try {
    goals = JSON.parse(rawGoals);
  } catch {
    return { error: "We couldn't read your learning goals. Please try again." };
  }

  if (!Array.isArray(goals) || goals.length === 0) {
    return { error: "Please add at least one learning goal." };
  }

  if (goals.length > 10) {
    return { error: "You can add up to 10 learning goals during setup." };
  }

  for (const goal of goals) {
    if (
      !goal ||
      !["catalog", "custom"].includes(goal.type) ||
      !allowedLevels.includes(goal.currentLevel ?? "") ||
      !validDate(goal.targetCompletionDate)
    ) {
      return { error: "Please check your learning goal details." };
    }

    if (goal.type === "catalog" && !goal.learningGoalId) {
      return { error: "Please select a valid catalogue learning goal." };
    }

    if (goal.type === "custom") {
      if (
        !goal.topicId ||
        !goal.name?.trim() ||
        goal.name.trim().length > 150 ||
        !allowedGoalTypes.includes(goal.goalType ?? "")
      ) {
        return { error: "Please check your custom learning goal details." };
      }

      if (
        (goal.provider?.length ?? 0) > 150 ||
        (goal.description?.length ?? 0) > 500
      ) {
        return { error: "Your custom goal details are too long." };
      }
    }
  }

  const catalogIds = goals
    .filter((goal) => goal.type === "catalog")
    .map((goal) => goal.learningGoalId!);

  const customTopicIds = goals
    .filter((goal) => goal.type === "custom")
    .map((goal) => goal.topicId!);

  if (new Set(catalogIds).size !== catalogIds.length) {
    return { error: "You have selected the same learning goal more than once." };
  }

  const customNames = goals
    .filter((goal) => goal.type === "custom")
    .map((goal) => `${goal.topicId}:${goal.name!.trim().toLowerCase()}`);

  if (new Set(customNames).size !== customNames.length) {
    return { error: "You have added the same custom goal more than once." };
  }

  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  // Verify that catalogue goals exist and are active.
  if (catalogIds.length > 0) {
    const { data: validGoals, error } = await supabase
      .from("learning_goals")
      .select("id")
      .in("id", catalogIds)
      .eq("is_active", true);

    if (error || validGoals?.length !== new Set(catalogIds).size) {
      return { error: "One or more selected learning goals are unavailable." };
    }
  }

  // Verify that custom goals belong to active topics.
  if (customTopicIds.length > 0) {
    const uniqueTopicIds = [...new Set(customTopicIds)];

    const { data: validTopics, error } = await supabase
      .from("learning_topics")
      .select("id")
      .in("id", uniqueTopicIds)
      .eq("is_active", true);

    if (error || validTopics?.length !== uniqueTopicIds.length) {
      return { error: "One or more selected learning topics are unavailable." };
    }
  }

  // Retrieve existing goals so returning users can edit them.
  const { data: existingGoals, error: existingError } = await supabase
    .from("user_learning_goals")
    .select("id, learning_goal_id, custom_goal_name, custom_topic_id")
    .eq("user_id", user.id);

  if (existingError) {
    return { error: "We couldn't load your saved learning goals." };
  }

  const existing = existingGoals ?? [];
  const keepIds: string[] = [];

  for (const goal of goals) {
    const currentLevel = goal.currentLevel;
    const targetDate = goal.targetCompletionDate || null;

    if (goal.type === "catalog") {
      const match = existing.find(
        (item) => item.learning_goal_id === goal.learningGoalId
      );

      const values = {
        learning_goal_id: goal.learningGoalId,
        custom_topic_id: null,
        custom_goal_name: null,
        custom_goal_type: null,
        custom_provider: null,
        custom_description: null,
        current_level: currentLevel,
        target_completion_date: targetDate,
        status: "active",
      };

      if (match) {
        const { error } = await supabase
          .from("user_learning_goals")
          .update(values)
          .eq("id", match.id)
          .eq("user_id", user.id);

        if (error) {
          return { error: "We couldn't update one of your learning goals." };
        }

        keepIds.push(match.id);
      } else {
        const { data, error } = await supabase
          .from("user_learning_goals")
          .insert({ ...values, user_id: user.id })
          .select("id")
          .single();

        if (error || !data) {
          return { error: "We couldn't save one of your learning goals." };
        }

        keepIds.push(data.id);
      }
    } else {
      const name = goal.name!.trim();

      const match = existing.find(
        (item) =>
          item.learning_goal_id === null &&
          item.custom_topic_id === goal.topicId &&
          item.custom_goal_name?.toLowerCase() === name.toLowerCase()
      );

      const values = {
        learning_goal_id: null,
        custom_topic_id: goal.topicId,
        custom_goal_name: name,
        custom_goal_type: goal.goalType,
        custom_provider: goal.provider?.trim() || null,
        custom_description: goal.description?.trim() || null,
        current_level: currentLevel,
        target_completion_date: targetDate,
        status: "active",
      };

      if (match) {
        const { error } = await supabase
          .from("user_learning_goals")
          .update(values)
          .eq("id", match.id)
          .eq("user_id", user.id);

        if (error) {
          return { error: "We couldn't update one of your custom goals." };
        }

        keepIds.push(match.id);
      } else {
        const { data, error } = await supabase
          .from("user_learning_goals")
          .insert({ ...values, user_id: user.id })
          .select("id")
          .single();

        if (error || !data) {
          return { error: "We couldn't save one of your custom goals." };
        }

        keepIds.push(data.id);
      }
    }
  }

  // Remove goals that the user deliberately removed from this step.
  const { error: deleteError } = await supabase
    .from("user_learning_goals")
    .delete()
    .eq("user_id", user.id)
    .not("id", "in", `(${keepIds.join(",")})`);

  if (deleteError) {
    return {
      error: "Your goals were saved, but we couldn't finish updating your selection. Please try again.",
    };
  }

  // Advance the onboarding progress.
  const { error: profileError } = await supabase
    .from("profiles")
    .update({ onboarding_step: 3 })
    .eq("id", user.id);

  if (profileError) {
    return {
      error: "Your goals were saved, but we couldn't update your onboarding progress.",
    };
  }

  redirect("/onboarding?step=3");
}
