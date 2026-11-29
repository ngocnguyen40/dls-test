import { Button } from './Button';

export default {
  title: 'DLS/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    variant: { control: 'radio', options: ['primary', 'secondary'] },
    size: { control: 'radio', options: ['small', 'medium', 'large'] },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: { label: 'Button', variant: 'primary', size: 'medium', disabled: false },
};

export const Primary = { args: { variant: 'primary' } };
export const Secondary = { args: { variant: 'secondary' } };
export const Small = { args: { size: 'small' } };
export const Medium = { args: { size: 'medium' } };
export const Large = { args: { size: 'large' } };
export const Disabled = { args: { disabled: true } };
