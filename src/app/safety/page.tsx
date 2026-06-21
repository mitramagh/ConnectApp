"use client";

import { useAppStore } from "@/components/app-provider";
import { SectionHeading } from "@/components/section-heading";
import { communityPrinciples } from "@/lib/community";
import Link from "next/link";

const safetyTools = [
  {
    title: "Report and review",
    description: "Every profile, post, and event should expose a quick report action with a clear review path.",
  },
  {
    title: "Mute and block",
    description: "People should be able to exit an interaction without signaling a conflict publicly.",
  },
  {
    title: "Guided boundaries",
    description: "Community rules should be visible in plain language before anyone participates.",
  },
];

export default function SafetyPage() {
  const { resetDemo } = useAppStore();

  return (
    <main className="app-shell page-stack">
      <section className="page-intro-card">
        <p className="brand-kicker">Safety</p>
        <h1>Trust is product work, not just policy text.</h1>
        <p className="hero-text">
          The app should help people feel welcome while still giving them clear ways to control attention, visibility,
          and access.
        </p>
        <div className="hero-actions">
          <Link className="primary-button" href="/feed">
            Return to feed
          </Link>
          <Link className="ghost-button" href="/events">
            Browse events
          </Link>
          <button className="ghost-button" type="button" onClick={resetDemo}>
            Reset demo data
          </button>
        </div>
      </section>

      <section className="content-grid">
        <div className="panel panel-accent">
          <SectionHeading
            eyebrow="Principles"
            title="The experience should reduce pressure"
            description="These rules keep the app from becoming another place where people feel judged or exposed."
          />

          <ul className="principle-list">
            {communityPrinciples.map((principle) => (
              <li key={principle.title}>
                <strong>{principle.title}</strong>
                <span>{principle.description}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <SectionHeading
            eyebrow="Tools"
            title="Basic moderation surfaces for the MVP"
            description="The first release should include clear entry points for reporting and hiding, even if the backend is simple."
          />

          <div className="step-list safety-tools-grid">
            {safetyTools.map((tool) => (
              <article className="step-card" key={tool.title}>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}