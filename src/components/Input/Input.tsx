import { useId } from 'react';
import './Input.css';

export type InputProps = {
  label: string;
  value?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password';
  disabled?: boolean;
  onChange?: (value: string) => void;
};

export function Input({
  label,
  value,
  placeholder,
  type = 'text',
  disabled,
  onChange,
}: InputProps) {
  const id = useId();
  return (
    <div className="input">
      <label htmlFor={id} className="input__label">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
        className="input__field"
      />
    </div>
  );
}
