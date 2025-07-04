import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export const RegisterErrorModal = ({
  isOpen,
  onClose,
  errorMessage = 'An error occurred during registration. Please try again.'
}: {
  isOpen: boolean;
  onClose: () => void;
  errorMessage?: string;
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">⚠️ Registration Error</DialogTitle>
        </DialogHeader>

        <div className="py-4 text-center">
          <p className="text-destructive">{errorMessage}</p>
        </div>

        <DialogFooter className="sm:justify-center">
          <Button onClick={onClose}>
            Okay
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
