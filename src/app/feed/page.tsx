"use client";

import { useAppStore } from "@/components/app-provider";
import { SectionHeading } from "@/components/section-heading";
import Link from "next/link";

export default function FeedPage() {
  const { state, toggleSavedPost } = useAppStore();

  return (
    <main className="app-shell page-stack">
      <section className="page-intro-card">
        <p className="brand-kicker">Community feed</p>
        <h1>Local posts with less pressure and more context.</h1>
        <p className="hero-text">
          The feed is designed for introductions, requests, and recurring rituals that make it easier to meet people
          in the same city.
        </p>
        <div className="hero-actions">
          <Link className="primary-button" href="/events">
            See events
          </Link>
          <Link className="ghost-button" href="/onboarding">
            Update profile
          </Link>
        </div>
      </section>

      <section className="panel">
        <SectionHeading
          eyebrow="Feed"
          title="Small signals, clear intentions"
          description="Posts are centered on activities and companionship, not endless performance or dating pressure."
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
              <div className="feed-actions">
                <button className="ghost-button" type="button" onClick={() => toggleSavedPost(post.id)}>
                  {post.savedByYou ? "Saved" : "Save"} · {post.saves}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}