/* Figma 아이콘 세트 레지스트리 (node 60:3260)
 *
 * SVG 원본을 문자열로 인라인한다.
 * ?url + <img>로 하면 currentColor가 동작하지 않아 아이콘에 토큰 색을 입힐 수 없다.
 */

const modules = import.meta.glob('./svg/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const ICONS: Record<string, string> = Object.fromEntries(
  Object.entries(modules).map(([path, source]) => [
    path.replace('./svg/', '').replace('.svg', ''),
    source,
  ]),
)

export type IconName =
  | 'arrow-down'
  | 'arrow-up'
  | 'chevron-double-left'
  | 'chevron-left'
  | 'chevron-right'
  | 'cloudtrail-s'
  | 'color-default'
  | 'company'
  | 'compute-auto-scale-s'
  | 'compute-image-s'
  | 'compute-instance-s-blue'
  | 'delete'
  | 'dooray-s'
  | 'folder'
  | 'hamburger'
  | 'lock'
  | 'notice-icon'
  | 'online-contact-s'
  | 'plus'
  | 'search'
  | 'service'
  | 'setting'
  | 'state-left'
  | 'workplace-erp-s'

export const iconNames = Object.keys(ICONS).sort() as IconName[]
