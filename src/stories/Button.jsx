import './button.css';

export const Button = ({
  variant = 'primary',
  primary,
  size = 'medium',
  label,
  disabled = false,
  backgroundColor,
  ...props
}) => {
  // "primary" (true/false) là cách gọi cũ của Header/Page mẫu, giữ lại để không lỗi
  const kind = primary === undefined ? variant : primary ? 'primary' : 'secondary';
  return (
    <button
      type="button"
      className={`dls-button dls-button--${kind} dls-button--${size}`}
      disabled={disabled}
      {...props}
    >
      {label}
    </button>
  );
};
