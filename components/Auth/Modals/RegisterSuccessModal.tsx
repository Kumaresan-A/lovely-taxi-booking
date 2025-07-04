import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface RegisterSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  handleLogin: () => void;
  isLogingLoading: boolean;
}

export const RegisterSuccessModal = ({
  isOpen,
  onClose,
  handleLogin,
  isLogingLoading,
}: RegisterSuccessModalProps) => {


  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">🎉 Registration Successful!</DialogTitle>
          <DialogDescription className="text-center">
            Your account has been created successfully.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 text-center">
          <p className="mb-4">Would you like to login now?</p>
        </div>

        <DialogFooter className="sm:justify-center gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLogingLoading}
          >
            Later
          </Button>
          <Button
            onClick={handleLogin}
            disabled={isLogingLoading}
          >
            {isLogingLoading ? 'Logging in...' : 'Login Now'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
