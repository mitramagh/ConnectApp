"use client";

import { useAppStore } from "@/components/app-provider";
import { SectionHeading } from "@/components/section-heading";
import Link from "next/link";

export default function EventsPage() {
  const { state, toggleEventJoin } = useAppStore();

  return (
    <main className="app-shell page-stack">
      <section className="page-intro-card">
        <p className="brand-kicker">Events</p>
        <h1>Gather in small rooms before the app gets bigger.</h1>
        <p className="hero-text">
          Events make belonging concrete. The first version focuses on hosted circles, walks, dinners, and calm social
          time.
        </p>
        <div className="hero-actions">
          <Link className="primary-button" href="/safety">
            Safety and moderation
          </Link>
          <Link className="ghost-button" href="/feed">
            Open feed
          </Link>
        </div>
      </section>

      <section className="panel">
        <SectionHeading
          eyebrow="Upcoming"
          title="Local events that give people a reason to show up"
          description="These are intentionally small and structured so new members can join without needing to be outgoing first."
        />

        <div className="event-grid">
          {state.events.map((event) => (
            <article className="event-card" key={event.title}>
              <div className="event-card-top">
                <span className="event-date">{event.date}</span>
                <span className="status-pill">{event.city}</span>
              </div>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <span className="event-category">{event.category}</span>
              <div className="event-footer">
                <span>{event.attendees} attending</span>
                <button className="ghost-button" type="button" onClick={() => toggleEventJoin(event.id)}>
                  {event.joinedByYou ? "Joined" : "Join list"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}