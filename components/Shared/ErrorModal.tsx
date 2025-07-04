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
          <DialogTitle className="text-center text-2xl">{title}</DialogTitle>
        </DialogHeader>

        <div className="py-4 text-center">
          <p className="text-destructive">{errorMessage}</p>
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
