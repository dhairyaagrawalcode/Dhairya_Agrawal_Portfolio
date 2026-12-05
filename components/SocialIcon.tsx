import React from "react";
import {
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiInstagram,
  FiYoutube,
} from "react-icons/fi";
import { SiCodeforces } from "react-icons/si";
import type { SocialLinkItem } from "@/lib/constants";

interface SocialIconProps {
  id: SocialLinkItem["id"];
  size?: number;
  className?: string;
}

export function SocialIcon({ id, size = 16, className = "" }: SocialIconProps) {
  switch (id) {
    case "github":
      return <FiGithub size={size} className={className} aria-hidden="true" />;
    case "linkedin":
      return (
        <FiLinkedin size={size} className={className} aria-hidden="true" />
      );
    case "codeforces":
      return (
        <SiCodeforces size={size} className={className} aria-hidden="true" />
      );
    case "youtube":
      return <FiYoutube size={size} className={className} aria-hidden="true" />;
    case "twitter":
      return <FiTwitter size={size} className={className} aria-hidden="true" />;
    case "instagram":
      return (
        <FiInstagram size={size} className={className} aria-hidden="true" />
      );
  }
}
