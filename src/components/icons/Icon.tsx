import type { HTMLAttributes } from 'react'
import { ICONS, type IconName } from './registry'

/** Figma가 쓰는 아이콘 크기. `sm`은 모달 안내문(scale/13), `md`는 기본(scale/20). */
export type IconSize = 'sm' | 'md'

const sizes: Record<IconSize, string> = {
  sm: 'size-scale-13',
  md: 'size-scale-20',
}

export interface IconProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'dangerouslySetInnerHTML'> {
  /** Figma `ic/*` 심볼 이름. */
  name: IconName
  size?: IconSize
  /**
   * 스크린리더에 읽힐 이름. 생략하면 장식용으로 간주해 `aria-hidden` 처리한다.
   * 아이콘만으로 동작을 나타내는 버튼에는 반드시 지정할 것.
   */
  label?: string
}

/**
 * Figma 아이콘 세트(node 60:3260).
 *
 * 색은 `currentColor`를 따르므로 텍스트 색 토큰으로 제어한다.
 * `<Icon name="search" className="text-icon-accent" />`
 */
export function Icon({ name, size = 'md', label, className = '', ...props }: IconProps) {
  const source = ICONS[name]
  if (!source) return null

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center text-icon-default [&>svg]:size-full ${sizes[size]} ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: source }}
      {...props}
    />
  )
}
