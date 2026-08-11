import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'
import type { ButtonSize, ButtonVariant } from './Button'

const VARIANTS: ButtonVariant[] = ['primary', 'secondary', 'tertiary']
const SIZES: ButtonSize[] = ['lg', 'md', 'sm']

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/bPwR0Q0ywpU8FFiI6YP89f/-NHN-%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Copy---Copy-?node-id=70-4864',
    },
  },
  args: {
    children: '다음',
    leadingIcon: 'plus',
    trailingIcon: 'chevron-double-left',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS },
    size: { control: 'inline-radio', options: SIZES },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = { args: { variant: 'primary' } }
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Tertiary: Story = { args: { variant: 'tertiary' } }

/** 아이콘 없이도 쓸 수 있다. */
export const TextOnly: Story = {
  args: { leadingIcon: undefined, trailingIcon: undefined },
}

/** disabled는 색을 바꾸지 않고 불투명도만 40%로 낮춘다. */
export const Disabled: Story = { args: { disabled: true } }

/** Figma의 3 size × 3 variant × 3 state 전체. */
export const Matrix: Story = {
  render: (args) => (
    <div className="flex flex-col gap-scale-24">
      {SIZES.map((size) => (
        <div key={size} className="flex flex-col gap-scale-8">
          <span className="typography-caption-small text-text-secondary">size = {size}</span>
          {(['default', 'disabled'] as const).map((state) => (
            <div key={state} className="flex items-center gap-scale-12">
              {VARIANTS.map((variant) => (
                <Button
                  key={variant}
                  {...args}
                  variant={variant}
                  size={size}
                  disabled={state === 'disabled'}
                />
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
}
