
"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type AvailabilityState = {
  error?: string;
};

type AvailabilitySlot = {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
};

function isValidTime(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export async function saveAvailability(
  _previousState: AvailabilityState,
  formData: FormData
): Promise<AvailabilityState> {
  let slots: AvailabilitySlot[];

  try {
    slots = JSON.parse(String(formData.get("availability") ?? ""));
  } catch {
    return {
      error: "We couldn't read your availability. Please try again.",
    };
  }

  if (!Array.isArray(slots) || slots.length === 0) {
    return {
      error: "Please add at least one availability slot.",
    };
  }

  if (slots.length > 21) {
    return {
      error: "You can add a maximum of 21 availability slots.",
    };
  }

  for (const slot of slots) {
    if (
      !Number.isInteger(slot.dayOfWeek) ||
      slot.dayOfWeek < 0 ||
      slot.dayOfWeek > 6 ||
      typeof slot.startTime !== "string" ||
      typeof slot.endTime !== "string" ||
      !isValidTime(slot.startTime) ||
      !isValidTime(slot.endTime) ||
      slot.startTime >= slot.endTime
    ) {
      return {
        error: "Please check your selected days and time ranges.",
      };
    }
  }

  // Prevent overlapping slots on the same day.
  for (let day = 0; day <= 6; day++) {
    const daySlots = slots
      .filter((slot) => slot.dayOfWeek === day)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));

    for (let i = 1; i < daySlots.length; i++) {
      if (daySlots[i].startTime < daySlots[i - 1].endTime) {
        return {
          error: "Some of your availability slots overlap. Please adjust them.",
        };
      }
    }
  }

  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  // Replace the user's existing availability.
  const { error: deleteError } = await supabase
    .from("user_availability")
    .delete()
    .eq("user_id", user.id);

  if (deleteError) {
    return {
      error: "We couldn't update your existing availability. Please try again.",
    };
  }

  const rows = slots.map((slot) => ({
    user_id: user.id,
    day_of_week: slot.dayOfWeek,
    start_time: slot.startTime,
    end_time: slot.endTime,
  }));

  const { error: insertError } = await supabase
    .from("user_availability")
    .insert(rows);

  if (insertError) {
    return {
      error: "We couldn't save your availability. Please try again.",
    };
  }

  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      onboarding_step: 4,
      onboarding_completed: true,
    })
    .eq("id", user.id);

  if (profileError) {
    return {
      error: "Your availability was saved, but we couldn't complete your onboarding. Please try again.",
    };
  }

  redirect("/dashboard");
}
