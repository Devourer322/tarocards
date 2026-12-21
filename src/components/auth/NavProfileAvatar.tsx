"use client";

import { ProfileIcon } from "@/components/icons/NavIcons";
import { useUserStore } from "@/store/user";

function getInitials(username: string): string {
  const trimmed = username.trim();

  return trimmed.length > 0 ? trimmed.slice(0, 1).toUpperCase() : "✦";
}

type NavProfileAvatarProps = {
  className?: string;
};

export function NavProfileAvatar({ className = "h-5 w-5" }: NavProfileAvatarProps) {
  const user = useUserStore((state) => state.user);

  if (user?.avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.avatarUrl}
        alt=""
        className={`${className} rounded-full object-cover`}
      />
    );
  }

  if (user) {
    return (
      <span
        className={`flex items-center justify-center rounded-full bg-gold/15 font-display text-[10px] text-gold ${className}`}
      >
        {getInitials(user.username)}
      </span>
    );
  }

  return <ProfileIcon className={className} />;
}
