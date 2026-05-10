import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Basic: Story = {
  args: {
    title: 'Card title',
    children: 'A short description that lives inside the card body.',
  },
};

export const NoTitle: Story = {
  args: {
    children: 'Card without a title.',
  },
};
