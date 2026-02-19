import { useVerifySubscription } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Youtube } from 'lucide-react';
import { toast } from 'sonner';

interface SubscriptionGateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SubscriptionGateModal({ isOpen, onClose }: SubscriptionGateModalProps) {
  const { identity } = useInternetIdentity();
  const verifySubscriptionMutation = useVerifySubscription();

  const handleVerify = async () => {
    if (!identity) return;

    try {
      await verifySubscriptionMutation.mutateAsync({
        principal: identity.getPrincipal().toString(),
        verified: true
      });
      toast.success('Thank you for subscribing!');
      onClose();
    } catch (error) {
      toast.error('Failed to verify subscription');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">Subscribe to Our YouTube Channel</DialogTitle>
          <DialogDescription className="text-center">
            Subscribe to @coep_conceptdelta2031 to unlock full access to all tests and features!
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-4">
          <Button
            asChild
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            <a
              href="https://www.youtube.com/@coep_conceptdelta2031"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Youtube className="mr-2 h-5 w-5" />
              Subscribe Now
            </a>
          </Button>
          <Button
            onClick={handleVerify}
            disabled={verifySubscriptionMutation.isPending}
            variant="outline"
          >
            {verifySubscriptionMutation.isPending ? 'Verifying...' : "I've Subscribed"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
