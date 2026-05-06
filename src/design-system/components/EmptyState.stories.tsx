import type { Meta, StoryObj } from '@storybook/react';
import { EmptyState } from './EmptyState';

const meta: Meta<typeof EmptyState> = {
  title: 'Components/EmptyState',
  component: EmptyState,
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {
  args: {
    title: '目前沒有資料',
    description: '建立第一筆資料以開始使用',
  },
};

export const WithActions: Story = {
  args: {
    title: '尚未建立任何使用者',
    description: '新增使用者即可開始指派角色與權限',
    actions: [
      { label: '匯入', onClick: () => alert('import') },
      { label: '新增使用者', primary: true, onClick: () => alert('create') },
    ],
  },
};

export const Simple: Story = {
  args: {
    image: 'simple',
    title: '查無結果',
    description: '請嘗試調整搜尋條件',
  },
};

export const SearchEmpty: Story = {
  args: {
    image: 'simple',
    description: '查無符合條件的使用者',
  },
};
