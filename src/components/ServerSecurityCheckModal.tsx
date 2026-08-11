import { Button } from './Button'
import { Icon } from './icons'
import { Modal } from './Modal'

const NOTICES = [
  '팝업이 차단된 경우, "팝업을 항상 허용" 옵션을 열어주신 후 결제 수단 추가/변경을 부탁드립니다.',
  '팝업이 차단된 결제 수단은 NHN Cloud 서비스를 이용하기 위해 반드시 등록해야 합니다.',
  '결제 수단은 NHN Cloud 서비스를 이용하기 위해 반드시 등록해야 합니다.',
  '동일한 결제 수단은 최대 3개의 계정에 등록할 수 있습니다.',
]

const STEPS = ['결제 수단 등록', '조직/프로젝트 확인']

function Step({ index, label, active }: { index: number; label: string; active: boolean }) {
  return (
    <div className="flex w-modal-step-col flex-col items-center gap-scale-10">
      <span
        className={`flex size-modal-badge items-center justify-center rounded-full typography-heading-4 ${
          active ? 'bg-interactive-primary text-fill-white' : 'bg-border-subtle text-text-default'
        }`}
        aria-current={active ? 'step' : undefined}
      >
        {index}
      </span>
      <span className="typography-caption-base text-center text-text-default">{label}</span>
    </div>
  )
}

export interface ServerSecurityCheckModalProps {
  /** 현재 단계 (1부터). */
  currentStep?: number
  onClose?: () => void
  onCancel?: () => void
  onNext?: () => void
  onAddCard?: () => void
}

/**
 * Figma `Modal/Server Security Check` (node 329:1587).
 *
 * 결제 수단 등록 → 조직/프로젝트 확인 2단계 중 1단계 화면.
 */
export function ServerSecurityCheckModal({
  currentStep = 1,
  onClose,
  onCancel,
  onNext,
  onAddCard,
}: ServerSecurityCheckModalProps) {
  return (
    <Modal
      title="Server Security Check"
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" size="lg" onClick={onCancel}>
            취소
          </Button>
          <Button variant="primary" size="lg" onClick={onNext}>
            다음
          </Button>
        </>
      }
    >
      <div className="min-h-modal-steps w-full border-b border-border-subtle">
        <ol className="flex items-center justify-center pt-modal-steps-top">
          {STEPS.map((label, i) => (
            <li key={label} className="flex items-center">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="h-px w-modal-step-line shrink-0 bg-bg-muted"
                />
              )}
              <Step index={i + 1} label={label} active={currentStep === i + 1} />
            </li>
          ))}
        </ol>
      </div>

      <section className="flex flex-col gap-scale-5 pb-scale-10 pt-scale-24">
        <h3 className="typography-body-base text-text-default">결제 수단</h3>

        <ul>
          {NOTICES.map((notice) => (
            <li key={notice} className="flex min-h-control-md items-center gap-scale-5">
              <Icon name="notice-icon" size="sm" className="text-status-critical" />
              <span className="typography-caption-base py-scale-6 text-text-secondary">
                {notice}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex justify-center border border-border-subtle py-modal-card-y">
          <button
            type="button"
            onClick={onAddCard}
            className="inline-flex h-control-lg items-center rounded-full bg-bg-subtle px-scale-10 text-icon-tertiary"
          >
            <Icon name="plus" label="결제 수단 추가" />
          </button>
        </div>
      </section>
    </Modal>
  )
}
