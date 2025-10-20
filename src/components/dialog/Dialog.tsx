import {
  Dialog as BaseDialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface Props {
  titleDialog: string;
  descriptionDialog?: string;
  children?: React.ReactNode;
  footerButtons?: React.ReactNode;
  onOpenChange?: (open: boolean) => void;
}

export default function Dialog({
  titleDialog,
  descriptionDialog = '',
  children,
  footerButtons,
  onOpenChange,
}: Props) {
  return (
    <BaseDialog open onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{titleDialog}</DialogTitle>
          <DialogDescription>{descriptionDialog}</DialogDescription>
        </DialogHeader>
        {children}

        {footerButtons && <DialogFooter>{footerButtons}</DialogFooter>}
      </DialogContent>
    </BaseDialog>
  );
}
