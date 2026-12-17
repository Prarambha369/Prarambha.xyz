"use client";

import { useMemo, useRef } from "react";
import ProfileIcon from "./ProfileIcon";
import { useTypewriter } from "./useTypewriter";
import { useTilt } from "./useTilt";
import type { ProfileSite } from "./site";

function isExternal(href: string) {
  return /^https?:\/\//i.test(href);
}

/** Profile card. Ported from pebo-codes-finish. */
export default function ProfileCard({ site }: { site: ProfileSite }) {
  const { identity, social = [], effects, typewriter = [] } = site;
  const monogram = (identity.name || "?").trim().charAt(0).toUpperCase();

  const cardRef = useRef<HTMLDivElement>(null);
  useTilt(cardRef, { enabled: effects.tilt });

  const taglinePhrases = useMemo(
    () => (typewriter.length ? typewriter : identity.tagline ? [identity.tagline] : []),
    [typewriter, identity.tagline],
  );
  const { text: typedTagline, animating } = useTypewriter(taglinePhrases, {
    enabled: effects.typewriter,
  });

  return (
    <section className="profile" aria-label="Profile">
      <div
        ref={cardRef}
        className={`profile-card glass-panel ${effects.glow ? "profile-card--glow" : ""} ${
          effects.tilt ? "profile-card--tilt" : ""
        }`}
      >
        <span className="profile-avatar">
          {identity.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element -- local avatar, fixed square size
            <img src={identity.avatar} alt={identity.name} />
          ) : (
            <span className="profile-monogram">{monogram}</span>
          )}
        </span>

        <h1 className="profile-name">{identity.name}</h1>

        {identity.badges?.length ? (
          <div className="profile-badges" aria-label="Badges">
            {identity.badges.map((b) => (
              <span
                className={`profile-badge ${b.variant === "exclusive" ? "profile-badge--exclusive" : ""}`}
                key={b.icon + b.label}
                title={b.label}
              >
                <ProfileIcon name={b.icon} size={15} />
              </span>
            ))}
          </div>
        ) : null}

        {taglinePhrases.length ? (
          <p className="profile-tagline">
            <span>{typedTagline}</span>
            {animating ? <span className="profile-caret" aria-hidden="true" /> : null}
          </p>
        ) : null}
        {identity.bio ? <p className="profile-bio">{identity.bio}</p> : null}

        <div className="profile-meta">
          {identity.location ? (
            <span className="profile-meta__item">
              <span className="profile-meta__dot" aria-hidden="true" />
              {identity.location}
            </span>
          ) : null}
          {identity.joined ? <span className="profile-meta__item">{identity.joined}</span> : null}
        </div>

        {social.length ? (
          <nav className="profile-socials" aria-label="Links">
            {social.map((link) => {
              const external = isExternal(link.href);
              return (
                <a
                  key={link.id}
                  className="profile-social"
                  href={link.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer noopener" : undefined}
                  aria-label={link.label}
                  title={link.label}
                >
                  <ProfileIcon name={link.icon} size={19} />
                </a>
              );
            })}
          </nav>
        ) : null}
      </div>
    </section>
  );
}
