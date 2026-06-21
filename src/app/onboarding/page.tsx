"use client";

import { useAppStore } from "@/components/app-provider";
import { SectionHeading } from "@/components/section-heading";
import { onboardingSteps } from "@/lib/community";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";

const profilePrompts = [
  "Pick the city you want to feel at home in.",
  "Choose how visible you want to be.",
  "Set the type of companionship you are open to.",
];

export default function OnboardingPage() {
  const { state, hydrated, updateProfile, completeOnboarding } = useAppStore();
  const [formState, setFormState] = useState(state.profile);

  useEffect(() => {
    if (hydrated) {
      setFormState(state.profile);
    }
  }, [hydrated, state.profile]);

  const interestPreview = useMemo(() => formState.interests.filter(Boolean).slice(0, 6), [formState.interests]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateProfile(formState);
    completeOnboarding();
  }

  return (
    <main className="app-shell page-stack">
      <section className="page-intro-card">
        <p className="brand-kicker">Onboarding</p>
        <h1>Start gently, not publicly.</h1>
        <p className="hero-text">
          The signup flow is intentionally short so people can choose a pace, privacy level, and purpose before
          they meet anyone.
        </p>
        <div className="hero-actions">
          <Link className="primary-button" href="/profile">
            Preview profile
          </Link>
          <Link className="ghost-button" href="/safety">
            Read safety basics
          </Link>
        </div>
      </section>

      <section className="panel">
        <SectionHeading
          eyebrow="Steps"
          title="Three decisions before the first interaction"
          description="The first release can keep onboarding simple and respectful, then expand after a user has a basic profile."
        />

        <div className="step-list">
          {onboardingSteps.map((step, index) => (
            <article className="step-card" key={step.title}>
              <span className="step-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <SectionHeading
          eyebrow="Profile prompts"
          title="Questions that help without making people overexplain"
          description="The profile should capture context, not pressure people into a full biography."
        />

        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="field-card">
            <span>Name</span>
            <input value={formState.name} onChange={(event) => setFormState({ ...formState, name: event.target.value })} />
          </label>
          <label className="field-card">
            <span>Age</span>
            <input value={formState.age} onChange={(event) => setFormState({ ...formState, age: event.target.value })} />
          </label>
          <label className="field-card">
            <span>City</span>
            <input value={formState.city} onChange={(event) => setFormState({ ...formState, city: event.target.value })} />
          </label>
          <label className="field-card">
            <span>Languages</span>
            <input
              value={formState.languages}
              onChange={(event) => setFormState({ ...formState, languages: event.target.value })}
            />
          </label>
          <label className="field-card">
            <span>Comfort level</span>
            <input
              value={formState.comfortLevel}
              onChange={(event) => setFormState({ ...formState, comfortLevel: event.target.value })}
            />
          </label>
          <label className="field-card">
            <span>Connection style</span>
            <input
              value={formState.connectionStyle}
              onChange={(event) => setFormState({ ...formState, connectionStyle: event.target.value })}
            />
          </label>
          <label className="field-card field-card-wide">
            <span>Bio</span>
            <textarea value={formState.bio} onChange={(event) => setFormState({ ...formState, bio: event.target.value })} />
          </label>
          <label className="field-card field-card-wide">
            <span>Interests, comma-separated</span>
            <textarea
              value={formState.interests.join(", ")}
              onChange={(event) =>
                setFormState({
                  ...formState,
                  interests: event.target.value
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
                })
              }
            />
          </label>
          <div className="form-actions">
            <button className="primary-button" type="submit">
              Save profile
            </button>
            <Link className="ghost-button" href="/profile">
              Preview profile
            </Link>
          </div>
        </form>

        <div className="prompt-list">
          {profilePrompts.map((prompt) => (
            <article className="prompt-card" key={prompt}>
              <p>{prompt}</p>
            </article>
          ))}
        </div>

        <div className="preview-note-card">
          <p>Saved interests: {interestPreview.join(" · ")}</p>
        </div>
      </section>
    </main>
  );
}