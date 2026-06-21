"use client";

import { useAppStore } from "@/components/app-provider";
import { SectionHeading } from "@/components/section-heading";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

export default function ProfilePage() {
  const { state, hydrated, updateProfile } = useAppStore();
  const [formState, setFormState] = useState(state.profile);

  useEffect(() => {
    if (hydrated) {
      setFormState(state.profile);
    }
  }, [hydrated, state.profile]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateProfile(formState);
  }

  return (
    <main className="app-shell page-stack">
      <section className="page-intro-card">
        <p className="brand-kicker">Profile</p>
        <h1>Show enough to connect, not enough to overexpose.</h1>
        <p className="hero-text">
          The profile model is privacy-aware by default and designed to let people reveal more only when it makes sense.
        </p>
        <div className="hero-actions">
          <Link className="primary-button" href="/onboarding">
            Edit profile
          </Link>
          <Link className="ghost-button" href="/safety">
            Privacy settings
          </Link>
        </div>
      </section>

      <section className="content-grid">
        <div className="panel">
          <SectionHeading
            eyebrow="Preview"
            title="A profile card that feels human"
            description="The first release should balance personal context with enough restraint to feel safe."
          />

          <div className="profile-card profile-preview-large">
            <p className="profile-name">
              {formState.name}, {formState.age}
            </p>
            <p className="profile-meta">{formState.bio}</p>
            <ul>
              <li>Comfort level: {formState.comfortLevel}</li>
              <li>Looking for: {formState.connectionStyle.toLowerCase()}</li>
              <li>Languages: {formState.languages}</li>
            </ul>
          </div>
        </div>

        <div className="panel panel-accent">
          <SectionHeading
            eyebrow="Privacy"
            title="Controls that reduce risk and shame"
            description="Members should be able to edit visibility, limit discovery, and keep details private until trust builds."
          />

          <ul className="principle-list profile-detail-list">
            <li>
              <strong>City</strong>
              <span>{formState.city}</span>
            </li>
            <li>
              <strong>Languages</strong>
              <span>{formState.languages}</span>
            </li>
            <li>
              <strong>Comfort level</strong>
              <span>{formState.comfortLevel}</span>
            </li>
            <li>
              <strong>Connection style</strong>
              <span>{formState.connectionStyle}</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="panel">
        <SectionHeading
          eyebrow="Interests"
          title="Shared routines that help people start a conversation"
          description="The profile should make it obvious where a person might fit into a local community."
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
            <Link className="ghost-button" href="/feed">
              Go to feed
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}