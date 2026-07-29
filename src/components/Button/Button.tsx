import { type ButtonHTMLAttributes } from 'react';
import type { StyledButtonProps } from './Button.styles';
import { StyledButton } from './Button.styles';

type NativeButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonProps = NativeButtonProps & {
  variant?: StyledButtonProps['$variant'];
  size?: StyledButtonProps['$size'];
  fullWidth?: StyledButtonProps['$fullWidth'];
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  children,
  ...props
}: ButtonProps) {
  return (
    <StyledButton $variant={variant} $size={size} $fullWidth={fullWidth} {...props}>
      {children}
    </StyledButton>
  );
}
