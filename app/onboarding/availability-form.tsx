
"use client";

import { useState, useActionState } from "react";
import {
  saveAvailability,
  type AvailabilityState,
} from "@/app/onboarding/availability-actions";

type AvailabilitySlot = {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
};

type AvailabilityFormProps = {
  existingAvailability: {
    day_of_week: number;
    start_time: string;
    end_time: string;
  }[];
};

const initialState: AvailabilityState = {};

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const fieldClass =
  "w-full rounded-xl border border-gray-300 bg-white px-3 py-3 text-sm text-gray-900 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100";

export default function AvailabilityForm({
  existingAvailability,
}: AvailabilityFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveAvailability,
    initialState
  );

  const [slots, setSlots] = useState<AvailabilitySlot[]>(
    () =>
      existingAvailability.map((slot) => ({
        dayOfWeek: slot.day_of_week,
        startTime: slot.start_time.slice(0, 5),
        endTime: slot.end_time.slice(0, 5),
      }))
  );

  const [day, setDay] = useState("1");
  const [startTime, setStartTime] = useState("18:00");
  const [endTime, setEndTime] = useState("20:00");
  const [slotError, setSlotError] = useState("");

  function addSlot() {
    const dayOfWeek = Number(day);

    if (!startTime || !endTime || startTime >= endTime) {
      setSlotError("Please select a valid start and end time.");
      return;
    }

    const overlaps = slots.some(
      (slot) =>
        slot.dayOfWeek === dayOfWeek &&
        startTime < slot.endTime &&
        endTime > slot.startTime
    );

    if (overlaps) {
      setSlotError(
        "This time overlaps with another slot on the selected day."
      );
      return;
    }

    if (slots.length >= 21) {
      setSlotError("You can add a maximum of 21 availability slots.");
      return;
    }

    setSlots((current) =>
      [...current, { dayOfWeek, startTime, endTime }].sort(
        (a, b) =>
          a.dayOfWeek - b.dayOfWeek ||
          a.startTime.localeCompare(b.startTime)
      )
    );

    setSlotError("");
  }

  function removeSlot(index: number) {
    setSlots((current) =>
      current.filter((_, slotIndex) => slotIndex !== index)
    );
    setSlotError("");
  }

  const groupedSlots = days
    .map((name, dayIndex) => ({
      dayIndex,
      name,
      slots: slots.filter((slot) => slot.dayOfWeek === dayIndex),
    }))
    .filter((group) => group.slots.length > 0);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8">
          <p className="text-sm font-semibold text-purple-700">
            SOMASYNC · ONBOARDING
          </p>

          <div className="mt-5 flex items-center gap-2">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`h-2 flex-1 rounded-full ${
                  step <= 4 ? "bg-purple-600" : "bg-gray-200"
                }`}
              />
            ))}
          </div>

          <p className="mt-3 text-sm text-gray-500">
            Step 4 of 4
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold text-gray-900">
            When are you available to study?
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            Add the days and times when you can study with a partner.
            You can add multiple time slots for each day.
          </p>

          <form action={formAction} className="mt-8 space-y-7">
            <input
              type="hidden"
              name="availability"
              value={JSON.stringify(slots)}
            />

            <section className="space-y-4">
              <h2 className="text-base font-semibold text-gray-900">
                Add availability
              </h2>

              <div>
                <label
                  htmlFor="availability-day"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Day
                </label>

                <select
                  id="availability-day"
                  value={day}
                  onChange={(event) => setDay(event.target.value)}
                  className={fieldClass}
                >
                  {days.map((name, index) => (
                    <option key={name} value={index}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="availability-start"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Start time
                  </label>

                  <input
                    id="availability-start"
                    type="time"
                    value={startTime}
                    onChange={(event) =>
                      setStartTime(event.target.value)
                    }
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="availability-end"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    End time
                  </label>

                  <input
                    id="availability-end"
                    type="time"
                    value={endTime}
                    onChange={(event) =>
                      setEndTime(event.target.value)
                    }
                    className={fieldClass}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={addSlot}
                className="w-full rounded-xl border border-purple-200 px-4 py-3 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
              >
                + Add time slot
              </button>

              {slotError && (
                <p role="alert" className="text-sm text-red-600">
                  {slotError}
                </p>
              )}
            </section>

            <section className="border-t border-gray-100 pt-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-semibold text-gray-900">
                  Your availability
                </h2>

                <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
                  {slots.length} {slots.length === 1 ? "slot" : "slots"}
                </span>
              </div>

              {groupedSlots.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-300 px-4 py-8 text-center">
                  <p className="text-sm font-medium text-gray-700">
                    No availability added yet
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Choose a day and time above, then add your first slot.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {groupedSlots.map((group) => (
                    <div key={group.dayIndex}>
                      <h3 className="mb-2 text-sm font-semibold text-gray-800">
                        {group.name}
                      </h3>

                      <div className="space-y-2">
                        {group.slots.map((slot) => {
                          const originalIndex = slots.indexOf(slot);

                          return (
                            <div
                              key={`${slot.dayOfWeek}-${slot.startTime}-${slot.endTime}`}
                              className="flex items-center justify-between gap-3 rounded-xl bg-gray-50 px-4 py-3"
                            >
                              <span className="text-sm text-gray-700">
                                {slot.startTime} – {slot.endTime}
                              </span>

                              <button
                                type="button"
                                onClick={() => removeSlot(originalIndex)}
                                aria-label={`Remove ${group.name} ${slot.startTime} to ${slot.endTime}`}
                                className="text-sm font-medium text-red-600 hover:text-red-800"
                              >
                                Remove
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {state.error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {state.error}
              </div>
            )}

            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <a
                href="/onboarding"
                className="rounded-xl border border-gray-300 px-5 py-3 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Back
              </a>

              <button
                type="submit"
                disabled={isPending || slots.length === 0}
                className="rounded-xl bg-purple-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? "Saving..." : "Complete Setup"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
