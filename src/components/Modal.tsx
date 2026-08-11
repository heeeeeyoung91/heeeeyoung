import { useId, type ReactNode } from 'react'
import { Icon } from './icons'

export interface ModalProps {
  /** 헤더 제목. `aria-labelledby`로 연결된다. */
  title: string
  /** 닫기 버튼 클릭 시. 생략하면 닫기 버튼을 렌더하지 않는다. */
  onClose?: () => void
  /** 푸터 영역. 보통 Button 2개. */
  footer?: ReactNode
  children: ReactNode
}

/**
 * 모달 셸 (Figma `Modal/*`, node 326:1638).
 *
 * 헤더(제목 + 닫기) / 본문 / 푸터 3단 구조만 담당하고 내용은 children이 채운다.
 *
 * 배경 스크림은 Figma에 정의되어 있지 않다 — 아트보드 배경색과 같은 `bg/inverse`를
 * 반투명으로 깔았다. 모달이 성립하려면 필요한 요소라 추가한 것이다.
 */
export function Modal({ title, onClose, footer, children }: ModalProps) {
  const titleId = useId()

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg-inverse/60 p-scale-20">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-full w-modal-panel flex-col rounded-2 bg-bg-canvas shadow-modal"
      >
        <header className="flex shrink-0 items-center pb-scale-30 pl-modal-inset pt-modal-header-top">
          <h2 id={titleId} className="typography-heading-3 text-text-default">
            {title}
          </h2>
        </header>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="absolute right-scale-20 top-scale-20 inline-flex rounded-2 text-icon-default"
          >
            <Icon name="delete" label="닫기" />
          </button>
        )}

        <div className="min-h-0 flex-1 overflow-y-auto px-modal-inset">{children}</div>

        {footer && (
          <footer className="flex shrink-0 items-center justify-end gap-scale-4 px-modal-inset py-scale-30">
            {footer}
          </footer>
        )}
      </div>
    </div>
  )
}
