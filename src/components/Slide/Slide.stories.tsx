import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slide } from './Slide';

const sampleSlides = [
  { id: '1', content: 'Slide 1' },
  { id: '2', content: 'Slide 2' },
  { id: '3', content: 'Slide 3' },
];

const meta = {
  title: 'Components/Slide',
  component: Slide,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['full', 'mobile'],
    },
  },
  args: {
    variant: 'full',
    slides: sampleSlides,
  },
} satisfies Meta<typeof Slide>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {
  args: {
    variant: 'full',
    slides: [
      { id: '1', content: 'Bem-vindo ao Design System' },
      { id: '2', content: 'Componentes reutilizáveis' },
      { id: '3', content: 'Tema consistente' },
    ],
  },
};

export const Mobile: Story = {
  args: {
    variant: 'mobile',
    slides: [
      { id: '1', content: 'Card 1' },
      { id: '2', content: 'Card 2' },
      { id: '3', content: 'Card 3' },
    ],
  },
};
