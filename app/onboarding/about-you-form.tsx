
"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  saveAboutYou,
  type OnboardingState,
} from "@/app/onboarding/actions";

type AboutYouFormProps = {
  fullName: string;
  country: string;
  timezone: string;
  bio: string;
};

type TimezoneOption = {
  value: string;
  city: string;
  label: string;
};

const initialState: OnboardingState = {};

const steps = [
  "About you",
  "Learning goals",
  "Study preferences",
  "Availability",
];

const legacyTimezones: Record<string, string> = {
  Nairobi: "Africa/Nairobi",
  Kampala: "Africa/Kampala",
  "Dar es Salaam": "Africa/Dar_es_Salaam",
  Kigali: "Africa/Kigali",
};

function getBrowserTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "Africa/Nairobi";
  } catch {
    return "Africa/Nairobi";
  }
}

function normalizeTimezone(timezone: string): string {
  return legacyTimezones[timezone] || timezone;
}

function getTimezoneOptions(): TimezoneOption[] {
  const intlWithTimezones = Intl as typeof Intl & {
    supportedValuesOf?: (key: "timeZone") => string[];
  };

  const timezones =
    intlWithTimezones.supportedValuesOf?.("timeZone") ?? [
      "Africa/Nairobi",
      "Africa/Lagos",
      "Africa/Cairo",
      "Africa/Johannesburg",
      "Europe/London",
      "Europe/Paris",
      "Europe/Berlin",
      "America/New_York",
      "America/Chicago",
      "America/Los_Angeles",
      "America/Toronto",
      "America/Sao_Paulo",
      "Asia/Dubai",
      "Asia/Kolkata",
      "Asia/Singapore",
      "Asia/Tokyo",
      "Asia/Shanghai",
      "Australia/Sydney",
      "Pacific/Auckland",
    ];

  return timezones
    .map((timezone) => {
      try {
        const city = timezone.split("/").pop()?.replace(/_/g, " ") || timezone;

        const parts = new Intl.DateTimeFormat("en", {
          timeZone: timezone,
          timeZoneName: "long",
        }).formatToParts(new Date());

        const timezoneName =
          parts.find((part) => part.type === "timeZoneName")?.value ||
          timezone;

        return {
          value: timezone,
          city,
          label: `${city} — ${timezoneName}`,
        };
      } catch {
        return null;
      }
    })
    .filter((option): option is TimezoneOption => option !== null)
    .sort((a, b) => a.city.localeCompare(b.city));
}

export default function AboutYouForm({
  fullName,
  country,
  timezone,
  bio,
}: AboutYouFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveAboutYou,
    initialState
  );

  const [selectedTimezone, setSelectedTimezone] = useState(
    normalizeTimezone(timezone)
  );

  const [timezoneSearch, setTimezoneSearch] = useState("");

  const [showTimezoneOptions, setShowTimezoneOptions] = useState(false);

  const timezoneOptions = useMemo(() => getTimezoneOptions(), []);

  useEffect(() => {
    if (!selectedTimezone) {
      setSelectedTimezone(getBrowserTimezone());
    }
  }, [selectedTimezone]);

  const selectedOption = timezoneOptions.find(
    (option) => option.value === selectedTimezone
  );

  useEffect(() => {
    if (selectedOption) {
      setTimezoneSearch(selectedOption.label);
    } else if (selectedTimezone) {
      setTimezoneSearch(selectedTimezone);
    }
  }, [selectedTimezone, selectedOption]);

  const filteredTimezones = useMemo(() => {
    const query = timezoneSearch.trim().toLowerCase();

    if (!query) {
      return timezoneOptions.slice(0, 8);
    }

    return timezoneOptions
      .filter(
        (option) =>
          option.city.toLowerCase().includes(query) ||
          option.label.toLowerCase().includes(query) ||
          option.value.toLowerCase().includes(query)
      )
      .slice(0, 8);
  }, [timezoneOptions, timezoneSearch]);

  function selectTimezone(option: TimezoneOption) {
    setSelectedTimezone(option.value);
    setTimezoneSearch(option.label);
    setShowTimezoneOptions(false);
  }

  return (
    <main className="min-h-screen bg-[#F8F7FC] px-5 py-10">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-purple-700">
            SomaSync<span className="text-purple-400">.</span>
          </Link>

          <span className="text-sm font-medium text-gray-500">
            Setting up your study space
          </span>
        </header>

        <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10">
          <div className="mb-8">
            <p className="text-sm font-semibold text-purple-700">
              LET&apos;S GET STARTED
            </p>

            <h1 className="mt-3 text-3xl font-bold text-gray-900">
              Tell us about yourself
            </h1>

            <p className="mt-3 leading-7 text-gray-600">
              A few details will help us create a better study experience
              and connect you with compatible study partners.
            </p>
          </div>

          <div className="mb-10">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-purple-700">
                Step 1 of 4
              </span>

              <span className="text-sm text-gray-500">25% complete</span>
            </div>

            <div className="flex gap-2">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className={`h-2 flex-1 rounded-full ${
                    index === 0 ? "bg-purple-600" : "bg-gray-200"
                  }`}
                />
              ))}
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2">
              {steps.map((step, index) => (
                <span
                  key={step}
                  className={`text-center text-xs ${
                    index === 0
                      ? "font-semibold text-purple-700"
                      : "text-gray-400"
                  }`}
                >
                  {step}
                </span>
              ))}
            </div>
          </div>

          <form action={formAction} className="space-y-6">
            <div>
              <label
                htmlFor="full_name"
                className="mb-2 block text-sm font-semibold text-gray-800"
              >
                Full name
              </label>

              <input
                id="full_name"
                type="text"
                value={fullName}
                disabled
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-500"
              />

              <p className="mt-2 text-xs text-gray-500">
                Your name was collected during registration.
              </p>
            </div>

            <div>
              <label
                htmlFor="country"
                className="mb-2 block text-sm font-semibold text-gray-800"
              >
                Country <span className="text-red-500">*</span>
              </label>

              <input
                id="country"
                name="country"
                type="text"
                required
                maxLength={100}
                defaultValue={country}
                placeholder="e.g. Kenya"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
              />

              <p className="mt-2 text-xs text-gray-500">
                Your country helps other learners understand your location.
              </p>
            </div>

            <div className="relative">
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="timezone_search"
                  className="block text-sm font-semibold text-gray-800"
                >
                  Your time zone <span className="text-red-500">*</span>
                </label>

                <span className="flex items-center gap-1 text-xs font-medium text-green-700">
                  <span>✓</span> Auto-detected
                </span>
              </div>

              <input
                id="timezone"
                name="timezone"
                type="hidden"
                value={selectedTimezone}
                required
              />

              <input
                id="timezone_search"
                type="text"
                role="combobox"
                aria-expanded={showTimezoneOptions}
                aria-controls="timezone-options"
                aria-autocomplete="list"
                autoComplete="off"
                value={timezoneSearch}
                onChange={(event) => {
                  setTimezoneSearch(event.target.value);
                  setShowTimezoneOptions(true);
                  setSelectedTimezone("");
                }}
                onFocus={() => setShowTimezoneOptions(true)}
                onBlur={() => {
                  window.setTimeout(
                    () => setShowTimezoneOptions(false),
                    150
                  );
                }}
                placeholder="Search for your city..."
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
              />

              {showTimezoneOptions && (
                <div
                  id="timezone-options"
                  role="listbox"
                  className="absolute z-20 mt-2 max-h-64 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white p-2 shadow-lg"
                >
                  {filteredTimezones.length > 0 ? (
                    filteredTimezones.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        role="option"
                        aria-selected={selectedTimezone === option.value}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => selectTimezone(option)}
                        className="w-full rounded-lg px-3 py-3 text-left text-sm transition hover:bg-purple-50"
                      >
                        <span className="block font-semibold text-gray-900">
                          {option.city}
                        </span>

                        <span className="mt-1 block text-xs text-gray-500">
                          {option.label.split(" — ")[1]}
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="px-3 py-4 text-sm text-gray-500">
                      No matching locations found. Try another city name.
                    </p>
                  )}
                </div>
              )}

              <p className="mt-2 text-xs text-gray-500">
                We detect your time zone automatically. You can search for
                another city if it needs correcting.
              </p>

              {selectedTimezone && selectedOption && (
                <p className="mt-2 text-sm font-medium text-purple-700">
                  Selected: {selectedOption.label}
                </p>
              )}
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="bio"
                  className="block text-sm font-semibold text-gray-800"
                >
                  A little about you
                </label>

                <span className="text-xs text-gray-400">Optional</span>
              </div>

              <textarea
                id="bio"
                name="bio"
                rows={4}
                maxLength={300}
                defaultValue={bio}
                placeholder="What motivates you to learn? What would you like a study partner to know about you?"
                className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
              />

              <p className="mt-2 text-xs text-gray-500">
                Maximum 300 characters.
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

            <div className="border-t border-gray-100 pt-6">
              <button
                type="submit"
                disabled={isPending || !selectedTimezone}
                className="w-full rounded-xl bg-purple-700 px-6 py-3.5 font-semibold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? "Saving your details..." : "Save and continue"}
              </button>

              <p className="mt-4 text-center text-xs text-gray-500">
                Your information helps improve study partner matching.
              </p>
            </div>
          </form>
        </section>

        <p className="mt-6 text-center text-sm text-gray-500">
          Learn together. Stay accountable.
        </p>
      </div>
    </main>
  );
}
