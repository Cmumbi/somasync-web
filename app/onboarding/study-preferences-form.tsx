
"use client";

import { useActionState } from "react";
import {
  saveStudyPreferences,
  type StudyPreferencesState,
} from "@/app/onboarding/study-preferences-actions";

type StudyPreferencesFormProps = {
  existingPreferences: {
    preferred_language: string | null;
    study_style: string | null;
    collaboration_preference: string | null;
    preferred_session_duration: number | null;
  } | null;
};

const initialState: StudyPreferencesState = {};

const fieldClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100";

const labelClass =
  "mb-2 block text-sm font-semibold text-gray-800";

export default function StudyPreferencesForm({
  existingPreferences,
}: StudyPreferencesFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveStudyPreferences,
    initialState
  );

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
                  step <= 3 ? "bg-purple-600" : "bg-gray-200"
                }`}
              />
            ))}
          </div>

          <p className="mt-3 text-sm text-gray-500">
            Step 3 of 4
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold text-gray-900">
            How do you like to study?
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            Tell us your study preferences so we can connect you
            with people who work well with your learning style.
          </p>

          <form action={formAction} className="mt-8 space-y-6">
            <div>
              <label htmlFor="preferred_language" className={labelClass}>
                Preferred study language
              </label>

              <input
                id="preferred_language"
                name="preferred_language"
                type="text"
                required
                maxLength={50}
                defaultValue={
                  existingPreferences?.preferred_language ?? "English"
                }
                placeholder="e.g. English, Swahili, French"
                className={fieldClass}
              />

              <p className="mt-1 text-xs text-gray-500">
                You can enter the language you are most comfortable using.
              </p>
            </div>

            <div>
              <label htmlFor="study_style" className={labelClass}>
                Your preferred study style
              </label>

              <select
                id="study_style"
                name="study_style"
                required
                defaultValue={
                  existingPreferences?.study_style ?? "mixed"
                }
                className={fieldClass}
              >
                <option value="focused">
                  Focused study – quiet, independent work together
                </option>
                <option value="discussion">
                  Discussion – sharing ideas and explaining concepts
                </option>
                <option value="problem_solving">
                  Problem-solving – exercises, practice and challenges
                </option>
                <option value="mixed">
                  A mix – different approaches depending on the topic
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="collaboration_preference"
                className={labelClass}
              >
                How would you prefer to collaborate?
              </label>

              <select
                id="collaboration_preference"
                name="collaboration_preference"
                required
                defaultValue={
                  existingPreferences?.collaboration_preference ?? "either"
                }
                className={fieldClass}
              >
                <option value="one_on_one">
                  One-on-one – study with a dedicated partner
                </option>
                <option value="small_group">
                  Small group – study with a few people
                </option>
                <option value="either">
                  Either – I'm open to both
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="preferred_session_duration"
                className={labelClass}
              >
                Preferred study session duration
              </label>

              <select
                id="preferred_session_duration"
                name="preferred_session_duration"
                required
                defaultValue={
                  String(
                    existingPreferences?.preferred_session_duration ?? 60
                  )
                }
                className={fieldClass}
              >
                <option value="25">25 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">60 minutes</option>
                <option value="90">90 minutes</option>
                <option value="120">120 minutes</option>
              </select>

              <p className="mt-1 text-xs text-gray-500">
                Choose a duration that fits your usual study routine.
              </p>
            </div>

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
                className="rounded-xl border border-gray-300 px-5 py-3 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                Back
              </a>

              <button
                type="submit"
                disabled={isPending}
                className="rounded-xl bg-purple-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? "Saving..." : "Save and Continue"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
