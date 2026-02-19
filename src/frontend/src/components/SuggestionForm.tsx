import { useState } from 'react';
import { useSubmitSuggestion } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

export default function SuggestionForm() {
  const [text, setText] = useState('');
  const submitSuggestionMutation = useSubmitSuggestion();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!text.trim()) {
      toast.error('Please enter your suggestion');
      return;
    }

    try {
      await submitSuggestionMutation.mutateAsync(text);
      toast.success('Suggestion submitted successfully!');
      setText('');
    } catch (error) {
      toast.error('Failed to submit suggestion');
    }
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share your feedback or suggestions to help us improve..."
            rows={4}
          />
          <Button type="submit" disabled={submitSuggestionMutation.isPending} className="w-full">
            {submitSuggestionMutation.isPending ? 'Submitting...' : 'Submit Suggestion'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
