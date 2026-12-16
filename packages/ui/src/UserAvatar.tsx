import { Avatar, type AvatarProps } from '@mantine/core';

export interface UserAvatarProps extends Omit<AvatarProps, 'src' | 'alt' | 'name' | 'children'> {
  /** Display name: image `alt` and initials fallback. */
  name: string;
  /** Profile picture URL (`avatarUrl` from the core API), initials when absent or broken. */
  src?: string | null;
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

/** Round person avatar (any size): profile picture, else initials on Epitech blue. */
export function UserAvatar({
  name,
  src,
  color = 'blue',
  variant = 'filled',
  radius = '100%',
  ...props
}: UserAvatarProps) {
  return (
    <Avatar
      src={src ?? null}
      alt={name}
      name={name}
      color={color}
      variant={variant}
      radius={radius}
      {...props}
    >
      {initials(name)}
    </Avatar>
  );
}
