import './Badge.css';

export type BadgeProps = {
  variant?: 'default' | 'primary';
  children: React.ReactNode;
};

export function Badge({ variant = 'default', children }: BadgeProps) {
  return <span className={`badge badge--${variant}`}>{children}</span>;
}
