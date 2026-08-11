import type { Meta, StoryObj } from '@storybook/react'
import { ServerSecurityCheckModal } from './ServerSecurityCheckModal'

const meta = {
  title: 'Components/ServerSecurityCheckModal',
  component: ServerSecurityCheckModal,
  parameters: {
    layout: 'fullscreen',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/3I1MZ1PxIPudNdiu5mozAh/-NHN-%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Copy---Copy---Copy-?node-id=326-1638',
    },
  },
  args: {
    currentStep: 1,
  },
  argTypes: {
    currentStep: { control: { type: 'inline-radio' }, options: [1, 2] },
  },
} satisfies Meta<typeof ServerSecurityCheckModal>

export default meta
type Story = StoryObj<typeof meta>

/** Figma 원본 그대로 — 1단계. */
export const Step1: Story = {}

/** 2단계로 넘어갔을 때 뱃지 상태. */
export const Step2: Story = { args: { currentStep: 2 } }
