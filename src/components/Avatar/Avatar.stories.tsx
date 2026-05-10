import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
};

export default meta;

type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
  args: { name: 'Ada Lovelace' },
};

export const Accent: Story = {
  args: { name: 'Grace Hopper', variant: 'accent' },
};

export const Bordered: Story = {
  args: { name: 'Alan Turing', bordered: true },
};
