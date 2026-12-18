
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logoutUser } from "@/app/dashboard/actions";

export const instant = false;

const levelLabels: Record<string, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const styleLabels: Record<string, string> = {
  focused: "Focused study",
  discussion: "Discussion",
  problem_solving: "Problem-solving",
  mixed: "A mix of approaches",
};

const collaborationLabels: Record<string, string> = {
  one_on_one: "One-on-one",
  small_group: "Small group",
  either: "Either",
};

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

type StudyPartnerCandidate = {
  candidate_id: string;
  full_name: string;
  country: string | null;
  bio: string | null;
  avatar_url: string | null;
  compatibility_score: number;
  goal_match_type: "exact_goal" | "same_topic" | "same_category" | null;
  availability_overlap_minutes: number;
  match_reasons: string[];
};

export default async function DashboardPage() {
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
      "full_name, onboarding_completed, country, timezone, bio"
    )
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile?.onboarding_completed) {
    redirect("/onboarding");
  }

  const [
    { data: userGoals, error: goalsError },
    { data: preferences },
    { data: availability },
  ] = await Promise.all([
    supabase
      .from("user_learning_goals")
      .select(
        "id, learning_goal_id, custom_goal_name, custom_goal_type, current_level, target_completion_date, status"
      )
      .eq("user_id", user.id)
      .eq("status", "active"),

    supabase
      .from("study_preferences")
      .select(
        "preferred_language, study_style, collaboration_preference, preferred_session_duration"
      )
      .eq("user_id", user.id)
      .maybeSingle(),

    supabase
      .from("user_availability")
      .select("id, day_of_week, start_time, end_time")
      .eq("user_id", user.id)
      .order("day_of_week")
      .order("start_time"),
  ]);

  const goals = userGoals ?? [];

  const catalogueIds = goals
    .filter((goal) => goal.learning_goal_id)
    .map((goal) => goal.learning_goal_id!);

  const { data: catalogueGoals } =
    catalogueIds.length > 0
      ? await supabase
          .from("learning_goals")
          .select("id, name, goal_type, provider")
          .in("id", catalogueIds)
      : { data: [] };

  const catalogueMap = new Map(
    (catalogueGoals ?? []).map((goal) => [goal.id, goal])
  );

  const {
    data: candidateData,
    error: candidatesError,
  } = await supabase.rpc("get_study_partner_candidates");

  const studyPartnerCandidates =
    (candidateData ?? []) as StudyPartnerCandidate[];

  const fullName =
    profile.full_name ||
    user.user_metadata?.full_name ||
    "Learner";

  const firstName = fullName.split(" ")[0];

  const activeDays = new Set(
    (availability ?? []).map((slot) => slot.day_of_week)
  ).size;

  const formatTime = (time: string) =>
    new Date(`2000-01-01T${time}`).toLocaleTimeString("en", {
      hour: "numeric",
      minute: "2-digit",
    });

    const matchTypeLabels: Record<string, string> = {
    exact_goal: "Exact learning goal",
    same_topic: "Same learning topic",
    same_category: "Same learning category",
  };

  const formatOverlap = (minutes: number) => {
    if (minutes >= 60 && minutes % 60 === 0) {
      const hours = minutes / 60;
      return `${hours} ${hours === 1 ? "hour" : "hours"} shared`;
    }

    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return `${hours}h ${remainingMinutes}m shared`;
    }

    return `${minutes} minutes shared`;
  };

  return (
    <main className="min-h-screen bg-[#F8F7FC] text-gray-900">
      {/* Navigation */}
      <header className="sticky top-0 z-20 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-purple-700">
            SomaSync<span className="text-purple-400">.</span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-gray-600 md:flex">
            <a href="#overview" className="text-purple-700">
              Dashboard
            </a>
            <a href="#goals" className="transition hover:text-purple-700">
              My Goals
            </a>
            <a href="#preferences" className="transition hover:text-purple-700">
              Study Preferences
            </a>
          </nav>

          <form action={logoutUser}>
            <button
              type="submit"
              className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Log out
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">

        {/* Welcome */}
        <section
          id="overview"
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-800 via-purple-700 to-indigo-700 p-7 text-white shadow-lg sm:p-10"
        >
          <div className="relative z-10 max-w-2xl">
            <p className="text-sm font-semibold tracking-widest text-purple-200">
              YOUR STUDY SPACE
            </p>

            <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
              Welcome back, {firstName}!
            </h1>

            <p className="mt-4 max-w-lg leading-7 text-purple-100">
              Every learning journey is better with accountability.
              Your next milestone starts here.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#goals"
                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-purple-800 transition hover:bg-purple-50"
              >
                View my learning goals
              </a>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 right-36 h-64 w-64 rounded-full border-[25px] border-white/10" />
        </section>

        {/* Overview cards */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Active learning goals</p>
            <p className="mt-3 text-3xl font-bold text-gray-900">
              {goalsError ? "—" : goals.length}
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Goals you're currently pursuing
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Available days</p>
            <p className="mt-3 text-3xl font-bold text-gray-900">
              {activeDays}
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Days you've set aside for studying
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Preferred session</p>
            <p className="mt-3 text-3xl font-bold text-gray-900">
              {preferences?.preferred_session_duration ?? "—"}
              {preferences?.preferred_session_duration ? (
                <span className="ml-1 text-base font-medium">min</span>
              ) : null}
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Your usual study session length
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Study language</p>
            <p className="mt-3 truncate text-2xl font-bold text-gray-900">
              {preferences?.preferred_language ?? "Not set"}
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Your preferred collaboration language
            </p>
          </div>
        </section>

        {/* Learning goals */}
        <section id="goals" className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-purple-700">
                YOUR LEARNING JOURNEY
              </p>
              <h2 className="mt-2 text-2xl font-bold">
                My learning goals
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                The goals you're working towards.
              </p>
            </div>

            <span className="rounded-full bg-purple-100 px-3 py-1.5 text-xs font-semibold text-purple-800">
              {goals.length} active
            </span>
          </div>

          {goalsError ? (
            <div className="mt-6 rounded-2xl border border-red-100 bg-white p-6 text-sm text-red-600">
              We couldn't load your learning goals. Please refresh the page.
            </div>
          ) : goals.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
              <p className="font-semibold text-gray-800">
                No active learning goals
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Your learning goals will appear here once you add them.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {goals.map((goal) => {
                const catalogue = goal.learning_goal_id
                  ? catalogueMap.get(goal.learning_goal_id)
                  : null;

                const name =
                  goal.custom_goal_name ??
                  catalogue?.name ??
                  "Learning goal";

                const type =
                  goal.custom_goal_type ??
                  catalogue?.goal_type ??
                  "other";

                return (
                  <article
                    key={goal.id}
                    className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="rounded-lg bg-purple-50 px-3 py-1.5 text-xs font-semibold capitalize text-purple-700">
                        {type.replace("_", " ")}
                      </span>
                      <span className="text-xs text-gray-400">
                        Active
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-gray-900">
                      {name}
                    </h3>

                    {catalogue?.provider && (
                      <p className="mt-1 text-sm text-gray-500">
                        {catalogue.provider}
                      </p>
                    )}

                    <div className="mt-5 border-t border-gray-100 pt-4">
                      <p className="text-xs text-gray-500">
                        Current level
                      </p>
                      <p className="mt-1 text-sm font-semibold text-gray-800">
                        {levelLabels[goal.current_level ?? ""] ?? "Not specified"}
                      </p>

                      {goal.target_completion_date && (
                        <div className="mt-4">
                          <p className="text-xs text-gray-500">
                            Target completion
                          </p>
                          <p className="mt-1 text-sm font-semibold text-gray-800">
                            {new Date(
                              `${goal.target_completion_date}T00:00:00`
                            ).toLocaleDateString("en", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Study preferences */}
        <section id="preferences" className="mt-12">
          <div>
            <p className="text-sm font-semibold text-purple-700">
              YOUR STUDY STYLE
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              How you like to study
            </h2>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900">
                Study approach
              </h3>
              <p className="mt-3 text-lg font-bold text-purple-700">
                {styleLabels[preferences?.study_style ?? ""] ?? "Not set"}
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Your preferred way of learning with others.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900">
                Collaboration preference
              </h3>
              <p className="mt-3 text-lg font-bold text-purple-700">
                {collaborationLabels[
                  preferences?.collaboration_preference ?? ""
                ] ?? "Not set"}
              </p>
              <p className="mt-2 text-sm text-gray-500">
                The type of study partnership you prefer.
              </p>
            </div>
          </div>
        </section>

        {/* Availability */}
        <section className="mt-12">
          <div>
            <p className="text-sm font-semibold text-purple-700">
              YOUR SCHEDULE
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Study availability
            </h2>
          </div>

          <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            {availability && availability.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {availability.map((slot) => (
                  <div
                    key={slot.id}
                    className="rounded-xl bg-gray-50 p-4"
                  >
                    <p className="font-semibold text-gray-900">
                      {days[slot.day_of_week]}
                    </p>
                    <p className="mt-2 text-sm text-gray-600">
                      {formatTime(slot.start_time)} – {formatTime(slot.end_time)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No availability has been added yet.
              </p>
            )}

            <p className="mt-5 text-xs text-gray-400">
              Time zone: {profile.timezone || "Not specified"}
            </p>
          </div>
        </section>

                {/* Study partner recommendations */}
        <section id="study-partners" className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-purple-700">
                FIND YOUR STUDY COMMUNITY
              </p>
              <h2 className="mt-2 text-2xl font-bold">
                Recommended study partners
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Learners matched with you based on your goals, preferences
                and availability.
              </p>
            </div>

            <span className="rounded-full bg-purple-100 px-3 py-1.5 text-xs font-semibold text-purple-800">
              {studyPartnerCandidates.length} matches
            </span>
          </div>

          {candidatesError ? (
            <div className="mt-6 rounded-2xl border border-red-100 bg-white p-6 text-sm text-red-600">
              We couldn't load study partner recommendations. Please refresh
              the page.
            </div>
          ) : studyPartnerCandidates.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
              <p className="font-semibold text-gray-800">
                No study partners found yet
              </p>
              <p className="mt-2 text-sm text-gray-500">
                As more learners complete their profiles and enable discovery,
                potential study partners will appear here.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {studyPartnerCandidates.map((candidate) => (
                <article
                  key={candidate.candidate_id}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-purple-100 text-lg font-bold text-purple-700">
                        {candidate.full_name
                          .split(" ")
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-gray-900">
                          {candidate.full_name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {candidate.country || "Country not specified"}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 rounded-xl bg-purple-50 px-3 py-2 text-center">
                      <p className="text-lg font-bold text-purple-700">
                        {candidate.compatibility_score}%
                      </p>
                      <p className="text-[10px] font-semibold text-purple-600">
                        MATCH
                      </p>
                    </div>
                  </div>

                  {candidate.bio && (
                    <p className="mt-5 text-sm leading-6 text-gray-600">
                      {candidate.bio}
                    </p>
                  )}

                  <div className="mt-5">
                    <span className="inline-block rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                      {candidate.goal_match_type
                        ? matchTypeLabels[candidate.goal_match_type]
                        : "Learning compatibility"}
                    </span>
                  </div>

                  <div className="mt-5 border-t border-gray-100 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Why this is a match
                    </p>

                    <ul className="mt-3 space-y-2">
                      {candidate.match_reasons.map((reason, index) => (
                        <li
                          key={`${candidate.candidate_id}-${index}`}
                          className="flex items-start gap-2 text-sm text-gray-700"
                        >
                          <span className="mt-0.5 text-green-600">✓</span>
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {candidate.availability_overlap_minutes > 0 && (
                    <div className="mt-5 rounded-xl bg-gray-50 px-4 py-3">
                      <p className="text-xs text-gray-500">
                        Shared availability
                      </p>
                      <p className="mt-1 text-sm font-semibold text-gray-800">
                        {formatOverlap(
                          candidate.availability_overlap_minutes
                        )}
                      </p>
                    </div>
                  )}

                  <div className="mt-5 border-t border-gray-100 pt-4">
                    <p className="text-xs text-gray-400">
                      Connection requests and messaging are coming next.
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Product features */}
        <section className="mt-12">
          <p className="text-sm font-semibold text-purple-700">
            YOUR NEXT STEPS
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            Make progress together
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: "🤝",
                title: "Study Partners",
                description:
                  "Discover people with similar learning goals and compatible schedules.",
              },
              {
                icon: "📅",
                title: "Study Sessions",
                description:
                  "Organise study time and build a consistent learning routine.",
              },
              {
                icon: "🏆",
                title: "Challenges & Streaks",
                description:
                  "Stay accountable, take on challenges and celebrate progress.",
              },
            ].map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <span className="text-3xl">{feature.icon}</span>
                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {feature.description}
                </p>
                <span className="mt-5 inline-block rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-500">
                  Coming soon
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-gray-200 py-8 text-center">
          <p className="font-semibold text-purple-700">
            SomaSync.
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Learn together. Stay accountable.
          </p>
        </footer>
      </div>
    </main>
  );
}
