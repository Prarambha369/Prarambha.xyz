// Profile-card configuration, ported from the local pebo-codes-finish source
// and re-pointed at the owner (real name, prarambha.xyz labels) using facts
// already present in this repository.

import type { ProfileIconName } from "./ProfileIcon";

export interface ProfileBadge {
  icon: ProfileIconName;
  label: string;
  variant?: "exclusive";
}

export interface ProfileSocial {
  id: string;
  label: string;
  icon: ProfileIconName;
  href: string;
}

export interface ProfileSite {
  identity: {
    name: string;
    handle: string;
    tagline: string;
    bio: string;
    avatar: string;
    location: string;
    joined: string;
    badges: ProfileBadge[];
  };
  effects: {
    typewriter: boolean;
    tilt: boolean;
    glow: boolean;
  };
  typewriter: string[];
  social: ProfileSocial[];
  media: {
    sources: { src: string; type: string }[];
    poster: string;
    audioSrc: string;
    audioOptional: boolean;
    reducedMotionRespect: boolean;
    track: {
      title: string;
      artist: string;
      note: string;
    };
    defaultVolume: number;
  };
}

export const profileSite: ProfileSite = {
  identity: {
    name: "Prarambha Bashyal",
    handle: "prarambha.xyz",
    tagline: "Ecosystem Founder & OSS Builder",
    bio: "",
    avatar: "/pfp.jpg",
    location: "Butwal, Nepal",
    joined: "",
    // Decorative badges (not verification), as in the source card.
    badges: [
      { icon: "bolt", label: "Founder", variant: "exclusive" },
      { icon: "code", label: "Developer" },
      { icon: "star", label: "Creator" },
    ],
  },

  // All effects respect prefers-reduced-motion.
  effects: {
    typewriter: true,
    tilt: true,
    glow: true,
  },
  // Phrases cycled by the typewriter (first is the reduced-motion fallback).
  typewriter: [
    "Ecosystem Founder & OSS Builder",
    "Founder of Butwal Hacks",
    "Building tech infrastructure in Butwal, Nepal",
  ],

  // Icon-only social row. Order = display order.
  social: [
    {
      id: "prarambha",
      label: "Prarambha",
      icon: "globe",
      href: "/visual-portfolio",
    },
    {
      id: "github",
      label: "GitHub",
      icon: "github",
      href: "https://github.com/Prarambha369",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      icon: "linkedin",
      href: "https://linkedin.com/in/misterbashyal",
    },
    {
      id: "x",
      label: "X",
      icon: "x",
      href: "https://x.com/MisterBashyal",
    },
    {
      id: "instagram",
      label: "Instagram",
      icon: "instagram",
      href: "https://www.instagram.com/prarambha369",
    },
  ],

  media: {
    sources: [{ src: "/media/hero.mp4", type: "video/mp4" }],
    poster: "/media/hero-poster.jpg",
    audioSrc: "/media/ambient-8d.mp3",
    audioOptional: true,
    reducedMotionRespect: true,
    track: {
      title: "Ambient 8D",
      artist: "prarambha.xyz",
      note: "Best with headphones",
    },
    defaultVolume: 0.45,
  },
};
