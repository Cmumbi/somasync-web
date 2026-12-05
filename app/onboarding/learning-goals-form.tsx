
"use client";

import { useActionState, useMemo, useState } from "react";
import {
  saveLearningGoals,
  type LearningGoalsState,
} from "@/app/onboarding/learning-goals-actions";

type Category = {
  id: string;
  name: string;
};

type Topic = {
  id: string;
  category_id: string;
  name: string;
};

type CatalogueGoal = {
  id: string;
  topic_id: string;
  name: string;
  goal_type: string;
  provider: string | null;
  description: string | null;
};

type ExistingGoal = {
  learning_goal_id: string | null;
  custom_topic_id: string | null;
  custom_goal_name: string | null;
  custom_goal_type: string | null;
  custom_provider: string | null;
  custom_description: string | null;
  current_level: string | null;
  target_completion_date: string | null;
};

type SelectedGoal = {
  type: "catalog" | "custom";
  learningGoalId?: string;
  topicId: string;
  name: string;
  goalType: string;
  provider?: string;
  description?: string;
  currentLevel: string;
  targetCompletionDate: string;
};

type LearningGoalsFormProps = {
  categories: Category[];
  topics: Topic[];
  catalogueGoals: CatalogueGoal[];
  existingGoals: ExistingGoal[];
};

const initialState: LearningGoalsState = {};

const goalTypes = [
  { value: "certification", label: "Certification" },
  { value: "course", label: "Course" },
  { value: "degree", label: "Degree" },
  { value: "examination", label: "Examination" },
  { value: "skill", label: "Skill" },
  { value: "other", label: "Other" },
];

const levels = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

export default function LearningGoalsForm({
  categories,
  topics,
  catalogueGoals,
  existingGoals,
}: LearningGoalsFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveLearningGoals,
    initialState
  );

  const [categoryId, setCategoryId] = useState("");
  const [topicId, setTopicId] = useState("");
  const [goalId, setGoalId] = useState("");

  const [selectedGoals, setSelectedGoals] = useState<SelectedGoal[]>(() =>
    existingGoals.map((goal) => {
      if (goal.learning_goal_id) {
        const catalogueGoal = catalogueGoals.find(
          (item) => item.id === goal.learning_goal_id
        );

        return {
          type: "catalog",
          learningGoalId: goal.learning_goal_id,
          topicId: catalogueGoal?.topic_id ?? "",
          name: catalogueGoal?.name ?? "Learning goal",
          goalType: catalogueGoal?.goal_type ?? "skill",
          currentLevel: goal.current_level ?? "beginner",
          targetCompletionDate: goal.target_completion_date ?? "",
        };
      }

      return {
        type: "custom",
        topicId: goal.custom_topic_id ?? "",
        name: goal.custom_goal_name ?? "",
        goalType: goal.custom_goal_type ?? "other",
        provider: goal.custom_provider ?? "",
        description: goal.custom_description ?? "",
        currentLevel: goal.current_level ?? "beginner",
        targetCompletionDate: goal.target_completion_date ?? "",
      };
    })
  );

  const [customName, setCustomName] = useState("");
  const [customType, setCustomType] = useState("certification");
  const [customProvider, setCustomProvider] = useState("");
  const [customDescription, setCustomDescription] = useState("");
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [localError, setLocalError] = useState("");

  const filteredTopics = useMemo(
    () => topics.filter((topic) => topic.category_id === categoryId),
    [topics, categoryId]
  );

  const filteredGoals = useMemo(
    () => catalogueGoals.filter((goal) => goal.topic_id === topicId),
    [catalogueGoals, topicId]
  );

  function addCatalogueGoal() {
    setLocalError("");

    const goal = catalogueGoals.find((item) => item.id === goalId);

    if (!goal) {
      setLocalError("Please select a learning goal.");
      return;
    }

    if (
      selectedGoals.some(
        (item) =>
          item.type === "catalog" &&
          item.learningGoalId === goal.id
      )
    ) {
      setLocalError("You have already added this learning goal.");
      return;
    }

    if (selectedGoals.length >= 10) {
      setLocalError("You can add up to 10 learning goals.");
      return;
    }

    setSelectedGoals((current) => [
      ...current,
      {
        type: "catalog",
        learningGoalId: goal.id,
        topicId: goal.topic_id,
        name: goal.name,
        goalType: goal.goal_type,
        currentLevel: "beginner",
        targetCompletionDate: "",
      },
    ]);

    setGoalId("");
  }

  function addCustomGoal() {
    setLocalError("");

    const name = customName.trim();

    if (!topicId) {
      setLocalError("Please select a topic for your custom goal.");
      return;
    }

    if (!name) {
      setLocalError("Please enter the name of your custom goal.");
      return;
    }

    if (
      selectedGoals.some(
        (item) =>
          item.topicId === topicId &&
          item.name.toLowerCase() === name.toLowerCase()
      )
    ) {
      setLocalError("This learning goal has already been added.");
      return;
    }

    if (selectedGoals.length >= 10) {
      setLocalError("You can add up to 10 learning goals.");
      return;
    }

    setSelectedGoals((current) => [
      ...current,
      {
        type: "custom",
        topicId,
        name,
        goalType: customType,
        provider: customProvider.trim(),
        description: customDescription.trim(),
        currentLevel: "beginner",
        targetCompletionDate: "",
      },
    ]);

    setCustomName("");
    setCustomProvider("");
    setCustomDescription("");
    setCustomType("certification");
    setShowCustomForm(false);
  }

  function updateGoal(
    index: number,
    field: "currentLevel" | "targetCompletionDate",
    value: string
  ) {
    setSelectedGoals((current) =>
      current.map((goal, i) =>
        i === index ? { ...goal, [field]: value } : goal
      )
    );
  }

  function removeGoal(index: number) {
    setSelectedGoals((current) =>
      current.filter((_, i) => i !== index)
    );
  }

  const steps = [
    "About you",
    "Learning goals",
    "Study preferences",
    "Availability",
  ];

  return (
    <main className="min-h-screen bg-[#F8F7FC] px-5 py-10">
      <div className="mx-auto max-w-3xl">

        <header className="mb-10">
          <span className="text-2xl font-bold text-purple-700">
            SomaSync<span className="text-purple-400">.</span>
          </span>
        </header>

        <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10">

          <div className="mb-8">
            <p className="text-sm font-semibold text-purple-700">
              YOUR LEARNING JOURNEY
            </p>

            <h1 className="mt-3 text-3xl font-bold text-gray-900">
              What are you learning?
            </h1>

            <p className="mt-3 leading-7 text-gray-600">
              Tell us what you're working towards. We'll use your goals
              to help you find compatible study partners.
            </p>
          </div>

          {/* Progress */}
          <div className="mb-10">
            <div className="mb-4 flex justify-between text-sm">
              <span className="font-semibold text-purple-700">
                Step 2 of 4
              </span>
              <span className="text-gray-500">50% complete</span>
            </div>

            <div className="flex gap-2">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className={`h-2 flex-1 rounded-full ${
                    index < 2 ? "bg-purple-600" : "bg-gray-200"
                  }`}
                />
              ))}
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2">
              {steps.map((step, index) => (
                <span
                  key={step}
                  className={`text-center text-xs ${
                    index === 1
                      ? "font-semibold text-purple-700"
                      : "text-gray-400"
                  }`}
                >
                  {step}
                </span>
              ))}
            </div>
          </div>

          {/* Catalogue selection */}
          <div className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Learning category
              </label>

              <select
                value={categoryId}
                onChange={(event) => {
                  setCategoryId(event.target.value);
                  setTopicId("");
                  setGoalId("");
                  setLocalError("");
                }}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
              >
                <option value="">Choose a category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Learning topic
              </label>

              <select
                value={topicId}
                disabled={!categoryId}
                onChange={(event) => {
                  setTopicId(event.target.value);
                  setGoalId("");
                  setLocalError("");
                }}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100 disabled:bg-gray-100"
              >
                <option value="">Choose a topic</option>
                {filteredTopics.map((topic) => (
                  <option key={topic.id} value={topic.id}>
                    {topic.name}
                  </option>
                ))}
              </select>
            </div>

            {topicId && (
              <>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-800">
                    Learning goal
                  </label>

                  <select
                    value={goalId}
                    onChange={(event) => setGoalId(event.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                  >
                    <option value="">Choose a learning goal</option>
                    {filteredGoals.map((goal) => (
                      <option key={goal.id} value={goal.id}>
                        {goal.name}
                      </option>
                    ))}
                  </select>

                  {filteredGoals.length === 0 && (
                    <p className="mt-2 text-sm text-gray-500">
                      No predefined goals are available for this topic yet.
                      You can add your own below.
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={addCatalogueGoal}
                  className="rounded-xl border border-purple-200 px-5 py-3 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
                >
                  + Add selected goal
                </button>

                <div className="border-t border-gray-100 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setShowCustomForm((value) => !value);
                      setLocalError("");
                    }}
                    className="text-sm font-semibold text-purple-700 hover:text-purple-900"
                  >
                    + Add a custom learning goal
                  </button>
                </div>
              </>
            )}

            {showCustomForm && topicId && (
              <div className="space-y-4 rounded-2xl border border-purple-100 bg-purple-50/50 p-5">

                <h2 className="font-semibold text-gray-900">
                  Create your own goal
                </h2>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-800">
                    Goal name
                  </label>
                  <input
                    value={customName}
                    onChange={(event) => setCustomName(event.target.value)}
                    maxLength={150}
                    placeholder="e.g. AWS Certified Solutions Architect"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-purple-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-800">
                    Goal type
                  </label>
                  <select
                    value={customType}
                    onChange={(event) => setCustomType(event.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900"
                  >
                    {goalTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-800">
                    Provider or institution
                    <span className="ml-2 font-normal text-gray-400">
                      Optional
                    </span>
                  </label>
                  <input
                    value={customProvider}
                    onChange={(event) => setCustomProvider(event.target.value)}
                    maxLength={150}
                    placeholder="e.g. AWS, Google, University of Nairobi"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-800">
                    Description
                    <span className="ml-2 font-normal text-gray-400">
                      Optional
                    </span>
                  </label>
                  <textarea
                    value={customDescription}
                    onChange={(event) => setCustomDescription(event.target.value)}
                    maxLength={500}
                    rows={3}
                    placeholder="Add a little context about what you want to achieve."
                    className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900"
                  />
                </div>

                <button
                  type="button"
                  onClick={addCustomGoal}
                  className="rounded-xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-800"
                >
                  Add custom goal
                </button>
              </div>
            )}
          </div>

          {/* Selected goals */}
          <div className="mt-10 border-t border-gray-100 pt-7">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                Your selected goals
              </h2>
              <span className="text-sm text-gray-500">
                {selectedGoals.length} / 10
              </span>
            </div>

            {selectedGoals.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-300 p-6 text-center">
                <p className="text-sm text-gray-500">
                  Your selected learning goals will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {selectedGoals.map((goal, index) => (
                  <div
                    key={`${goal.type}-${goal.learningGoalId ?? `${goal.topicId}-${goal.name}`}`}
                    className="rounded-2xl border border-gray-200 p-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wide text-purple-700">
                          {goal.type === "custom" ? "Custom goal" : goal.goalType}
                        </span>
                        <h3 className="mt-1 font-semibold text-gray-900">
                          {goal.name}
                        </h3>
                        {goal.provider && (
                          <p className="mt-1 text-sm text-gray-500">
                            {goal.provider}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => removeGoal(index)}
                        className="text-sm font-medium text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Current level
                        </label>
                        <select
                          value={goal.currentLevel}
                          onChange={(event) =>
                            updateGoal(index, "currentLevel", event.target.value)
                          }
                          className="w-full rounded-xl border border-gray-300 bg-white px-3 py-3 text-sm text-gray-900"
                        >
                          {levels.map((level) => (
                            <option key={level.value} value={level.value}>
                              {level.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Target completion date
                          <span className="ml-1 font-normal text-gray-400">
                            Optional
                          </span>
                        </label>
                        <input
                          type="date"
                          value={goal.targetCompletionDate}
                          onChange={(event) =>
                            updateGoal(
                              index,
                              "targetCompletionDate",
                              event.target.value
                            )
                          }
                          className="w-full rounded-xl border border-gray-300 bg-white px-3 py-3 text-sm text-gray-900"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {(localError || state.error) && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {localError || state.error}
            </div>
          )}

          <form action={formAction} className="mt-8 border-t border-gray-100 pt-6">
            <input
              type="hidden"
              name="goals"
              value={JSON.stringify(selectedGoals)}
            />

            <button
              type="submit"
              disabled={isPending || selectedGoals.length === 0}
              className="w-full rounded-xl bg-purple-700 px-6 py-3.5 font-semibold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? "Saving your goals..." : "Save and continue"}
            </button>

            <p className="mt-4 text-center text-xs text-gray-500">
              You can add or update learning goals later.
            </p>
          </form>

        </section>
      </div>
    </main>
  );
}
