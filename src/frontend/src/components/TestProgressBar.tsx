import { Button } from '@/components/ui/button';

interface TestProgressBarProps {
  totalQuestions: number;
  currentIndex: number;
  answers: bigint[];
  markedForReview: boolean[];
  onQuestionClick: (index: number) => void;
}

export default function TestProgressBar({
  totalQuestions,
  currentIndex,
  answers,
  markedForReview,
  onQuestionClick
}: TestProgressBarProps) {
  return (
    <div className="border-t pt-6">
      <h3 className="text-sm font-semibold mb-3">Question Navigation</h3>
      <div className="grid grid-cols-10 gap-2">
        {Array.from({ length: totalQuestions }, (_, i) => {
          const isAnswered = answers[i] > BigInt(0);
          const isMarked = markedForReview[i];
          const isCurrent = i === currentIndex;

          let bgColor = 'bg-gray-200 dark:bg-gray-800';
          if (isCurrent) bgColor = 'bg-[oklch(0.25_0.08_250)] text-white';
          else if (isMarked) bgColor = 'bg-yellow-200 dark:bg-yellow-900';
          else if (isAnswered) bgColor = 'bg-green-200 dark:bg-green-900';

          return (
            <Button
              key={i}
              variant="outline"
              size="sm"
              onClick={() => onQuestionClick(i)}
              className={`${bgColor} hover:opacity-80`}
            >
              {i + 1}
            </Button>
          );
        })}
      </div>
      <div className="flex gap-4 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 bg-green-200 dark:bg-green-900 rounded" />
          <span>Answered</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 bg-yellow-200 dark:bg-yellow-900 rounded" />
          <span>Marked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 bg-gray-200 dark:bg-gray-800 rounded" />
          <span>Unanswered</span>
        </div>
      </div>
    </div>
  );
}
