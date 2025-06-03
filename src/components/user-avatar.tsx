
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@/types";
import { useState, useEffect } from 'react'; // Import hooks

interface UserAvatarProps {
  user?: Pick<User, 'name' | 'avatarUrl' | 'dataAiHint'>; // Allow partial user for flexibility
  className?: string;
}

export function UserAvatar({ user, className }: UserAvatarProps) {
  const [initials, setInitials] = useState<string>('N A'); // Default initials, server will render this

  useEffect(() => {
    // This effect runs only on the client, after hydration
    const calculateInitials = (name?: string) => {
      if (!name) return 'N A';
      const names = name.split(' ');
      if (names.length === 1) return names[0][0]?.toUpperCase() || 'N';
      return (names[0][0]?.toUpperCase() || 'N') + (names[names.length - 1][0]?.toUpperCase() || 'A');
    };

    if (user?.name) {
      setInitials(calculateInitials(user.name));
    } else {
      setInitials('N A'); // Fallback if user or user.name is not present on client
    }
  }, [user?.name]); // Rerun if user.name changes

  return (
    <Avatar className={className}>
      <AvatarImage
        src={user?.avatarUrl}
        alt={user?.name || 'User Avatar'}
        data-ai-hint={user?.dataAiHint || "profile person"}
      />
      {/* AvatarFallback will initially render 'N A' on both server and client,
          then update to calculated initials on client via useEffect, avoiding mismatch. */}
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}
