"use client";

import { useAppStore } from "@/components/app-provider";
import { SectionHeading } from "@/components/section-heading";
import { communityPathways, communityPrinciples } from "@/lib/community";
import Link from "next/link";

export default function Home() {
  const { state, resetDemo } = useAppStore();

  return (
    <main className="app-shell">
      <section className="hero-card">
        <header className="topbar">
          <div>
            <p className="brand-kicker">ConnectApp</p>
            <h1>Belong without explanation.</h1>
            <p className="hero-text hero-subtitle">
              A calm, local community space for single immigrant adults who want friendship, conversation,
              and real-world connection without shame.
            </p>
          </div>
          <Link className="secondary-link" href="/events">
            Explore events
          </Link>
        </header>

        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-actions">
              <Link className="primary-button" href="/onboarding">
                Create your profile
              </Link>
              <Link className="ghost-button" href="/feed">
                See the community
              </Link>
              <button className="ghost-button" type="button" onClick={resetDemo}>
                Reset demo data
              </button>
            </div>

            <div className="stat-row" aria-label="Community highlights">
              <article>
                <strong>{state.profile.city}</strong>
                <span>your current city</span>
              </article>
              <article>
                <strong>{state.profile.interests.length}</strong>
                <span>shared interests on your profile</span>
              </article>
              <article>
                <strong>{state.onboardingComplete ? "Ready" : "Draft"}</strong>
                <span>profile status</span>
              </article>
            </div>
          </div>

          <aside className="preview-panel" aria-label="Profile preview">
            <div className="preview-header">
              <span className="status-pill">Local: {state.profile.city}</span>
              <span className="status-pill muted">Verified member</span>
            </div>
            <div className="profile-card">
              <p className="profile-name">
                {state.profile.name}, {state.profile.age}
              </p>
              <p className="profile-meta">{state.profile.bio}</p>
              <ul>
                <li>Comfort level: {state.profile.comfortLevel}</li>
                <li>Looking for: {state.profile.connectionStyle.toLowerCase()}</li>
                <li>Languages: {state.profile.languages}</li>
              </ul>
            </div>
            <div className="message-card">
              <p>“I wanted a place where I could show up as myself and not explain my whole life first.”</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="content-grid">
        <div className="panel">
          <SectionHeading
            eyebrow="Onboarding"
            title="You can jump into the next step from here"
            description="Your current profile is saved locally and can be edited in the dedicated onboarding flow."
          />

          <div className="step-list">
            {communityPathways.slice(0, 3).map((step, index) => (
              <article className="step-card" key={step.title}>
                <span className="step-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="panel panel-accent">
          <SectionHeading
            eyebrow="Trust"
            title="Safety is part of the product, not an afterthought"
            description="Members can report, mute, or hide. Profiles stay private until people choose to share more."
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
      </section>

      <section className="panel">
        <SectionHeading
          eyebrow="Community feed"
          title="Posts that feel local, warm, and low-pressure"
          description="This first version centers on simple introductions, shared routines, and invitations that do not assume dating."
        />

        <div className="feed-grid">
          {state.feed.map((post) => (
            <article className="feed-card" key={post.author}>
              <div className="feed-card-header">
                <div>
                  <h3>{post.author}</h3>
                  <p>{post.location}</p>
                </div>
                <span className="status-pill muted">{post.mood}</span>
              </div>
              <p>{post.message}</p>
              <div className="tag-row">
                {post.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <SectionHeading
          eyebrow="Events"
          title="Small gatherings that make it easier to show up"
          description="The MVP can highlight local meetups, workshops, and recurring circles so people can connect around something concrete."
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
              <div className="event-footer">
                <span>{event.attendees} attending</span>
                <a href="#" aria-label={`Join ${event.title}`}>
                  Join list
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <SectionHeading
          eyebrow="Next steps"
          title="Move from browsing to belonging"
          description="The route-based flow now gives each key part of the experience its own space, which makes the product easier to use and expand."
        />

        <div className="quick-route-grid">
          {communityPathways.map((pathway) => (
            <Link className="route-card" href={`/${pathway.title.toLowerCase()}`} key={pathway.title}>
              <strong>{pathway.title}</strong>
              <span>{pathway.description}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}