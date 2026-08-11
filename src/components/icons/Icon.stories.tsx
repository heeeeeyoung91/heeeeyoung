import type { Meta, StoryObj } from '@storybook/react'
import { Icon } from './Icon'
import { iconNames } from './registry'

const meta = {
  title: 'Components/Icon',
  component: Icon,
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/KNcEPjTxHfsR5tdwi0SnPt/-NHN-%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Copy-?node-id=60-3260',
    },
  },
  args: {
    name: 'search',
  },
  argTypes: {
    name: { control: 'select', options: iconNames },
  },
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** 색은 currentColor를 따르므로 텍스트 색 토큰으로 제어한다. */
export const Colors: Story = {
  render: (args) => (
    <div className="flex items-center gap-scale-16">
      <Icon {...args} className="text-icon-default" />
      <Icon {...args} className="text-icon-subtle" />
      <Icon {...args} className="text-icon-accent" />
      <Icon {...args} className="text-status-critical" />
      <Icon {...args} className="text-status-success" />
    </div>
  ),
}

/** Figma `icon` 섹션의 23개 전체. */
export const All: Story = {
  render: () => (
    <ul className="grid grid-cols-6 gap-scale-16">
      {iconNames.map((name) => (
        <li key={name} className="flex flex-col items-center gap-scale-6 p-scale-8">
          <Icon name={name} className="text-icon-default" />
          <span className="typography-caption-small text-text-secondary">{name}</span>
        </li>
      ))}
    </ul>
  ),
}
