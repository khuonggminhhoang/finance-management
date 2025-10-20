import { CirclePlusIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import React, { forwardRef, JSX } from 'react';

interface Props extends React.ComponentPropsWithRef<'button'> {
  title?: string;
  preIcon?: JSX.Element;
}

export const CreateButton = forwardRef<HTMLButtonElement, Props>(
  ({ title, preIcon, ...props }: Props, ref) => (
    <Button
      ref={ref}
      {...props}
      className="bg-sky-800 cursor-pointer hover:bg-sky-900"
    >
      {preIcon ?? <CirclePlusIcon size={48} color="#fff" />}
      {title ?? 'Create'}
    </Button>
  ),
);
CreateButton.displayName = 'CreateButton';
