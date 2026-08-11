import type { ButtonHTMLAttributes } from 'react'
import { Icon } from './icons'
import type { IconName } from './icons'

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Figma의 `type` 축. HTML `<button type>` 속성과 충돌하지 않도록 `variant`로 둔다.
   */
  variant?: ButtonVariant
  size?: ButtonSize
  /** 라벨 앞 아이콘. 디자인 기본값은 `plus`. */
  leadingIcon?: IconName
  /** 라벨 뒤 아이콘. 디자인 기본값은 `chevron-double-left`. */
  trailingIcon?: IconName
}

/* 색은 variant가, 치수는 size가 결정한다. disabled는 색을 바꾸지 않고 불투명도만 낮춘다
 * (Figma도 disabled 상태에 같은 fill을 쓰고 opacity 40%를 적용한다). */
const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-fill-primary-01 border-fill-primary-01 text-fill-white hover:bg-fill-primary-02 hover:border-fill-primary-02',
  secondary:
    'bg-fill-secondary-01 border-fill-secondary-01 text-fill-white hover:bg-fill-secondary-02 hover:border-fill-secondary-02',
  tertiary:
    'bg-fill-tertiary-01 border-border-default text-text-default hover:border-border-strong',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-control-sm px-scale-8 typography-caption-base',
  md: 'h-control-md min-w-control-min-md px-scale-12 typography-caption-base',
  lg: 'h-control-lg min-w-control-min-lg px-scale-12 typography-body-base',
}

/**
 * Figma Button (node 70:4864) — 3 variant × 3 size × 3 state.
 *
 * 아이콘은 `currentColor`를 따르므로 variant의 텍스트 색을 그대로 물려받는다.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  leadingIcon,
  trailingIcon,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-scale-1 rounded-2 border transition-colors disabled:pointer-events-none disabled:opacity-40 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {leadingIcon && <Icon name={leadingIcon} />}
      {children}
      {trailingIcon && <Icon name={trailingIcon} />}
    </button>
  )
}
