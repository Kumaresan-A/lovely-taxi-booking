import { AlertCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface ErrorModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  errorMessage: string;
  buttonText?: string;
}

export const ErrorModal = ({
  isOpen,
  onClose,
  title = '⚠️ Error',
  errorMessage,
  buttonText = 'Okay'
}: ErrorModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
            <AlertCircle className="h-6 w-6 text-red-600" aria-hidden="true" />
          </div>
          <DialogTitle className="text-center text-2xl mt-3">{title}</DialogTitle>
        </DialogHeader>

        <div className="py-4 text-center">
          <p className="text-muted-foreground">{errorMessage}</p>
        </div>

        <DialogFooter className="sm:justify-center">
          <Button onClick={onClose}>
            {buttonText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ErrorModal;
