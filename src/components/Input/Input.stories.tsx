import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Empty: Story = {
  args: { label: 'Email', placeholder: 'you@example.com', type: 'email' },
};

export const Filled: Story = {
  args: { label: 'Username', value: 'raphael' },
};

export const Disabled: Story = {
  args: { label: 'Read-only', value: 'cannot edit', disabled: true },
};
