import './Avatar.css';

export type AvatarProps = {
  name: string;
  variant?: 'default' | 'accent';
  size?: 'sm' | 'md';
  bordered?: boolean;
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');
}

export function Avatar({
  name,
  variant = 'default',
  size = 'md',
  bordered,
}: AvatarProps) {
  return (
    <span
      className={[
        'avatar',
        `avatar--${variant}`,
        `avatar--${size}`,
        bordered ? 'avatar--bordered' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={name}
    >
      {initials(name)}
    </span>
  );
}
