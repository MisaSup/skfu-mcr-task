import { ReactNode } from 'react';

export type Props = {
  isVisible: boolean;
  children: ReactNode;
  onClose: () => void;
};
