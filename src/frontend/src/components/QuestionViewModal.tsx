import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import type { Question } from '../backend';

interface QuestionViewModalProps {
  question: Question;
  isOpen: boolean;
  onClose: () => void;
}

export default function QuestionViewModal({ question, isOpen, onClose }: QuestionViewModalProps) {
  const getOptionText = (optionNum: number): string | null => {
    switch (optionNum) {
      case 1: return question.option1Text || null;
      case 2: return question.option2Text || null;
      case 3: return question.option3Text || null;
      case 4: return question.option4Text || null;
      default: return null;
    }
  };

  const getOptionImage = (optionNum: number): Uint8Array | null => {
    switch (optionNum) {
      case 1: return question.option1Image || null;
      case 2: return question.option2Image || null;
      case 3: return question.option3Image || null;
      case 4: return question.option4Image || null;
      default: return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Question #{question.id.toString()}
            <Badge>{question.subject}</Badge>
            <Badge variant="outline">Class {question.questionClass.toString()}</Badge>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {/* Question */}
          <div>
            <p className="font-semibold mb-2">Question:</p>
            {question.questionText && <p>{question.questionText}</p>}
            {question.questionImage && (
              <img
                src={URL.createObjectURL(new Blob([new Uint8Array(question.questionImage)], { type: 'image/jpeg' }))}
                alt="Question"
                className="max-h-64 mt-2"
              />
            )}
          </div>

          {/* Options */}
          <div>
            <p className="font-semibold mb-2">Options:</p>
            <div className="space-y-3">
              {[1, 2, 3, 4].map((num) => {
                const isCorrect = BigInt(num) === question.correctAnswer;
                const optionText = getOptionText(num);
                const optionImage = getOptionImage(num);

                return (
                  <div
                    key={num}
                    className={`p-3 rounded-lg border-2 ${
                      isCorrect ? 'border-green-500 bg-green-50 dark:bg-green-950' : 'border-gray-200'
                    }`}
                  >
                    <p className="font-medium mb-1">
                      Option {num} {isCorrect && '✓ (Correct)'}
                    </p>
                    {optionText && <p>{optionText}</p>}
                    {optionImage && (
                      <img
                        src={URL.createObjectURL(new Blob([new Uint8Array(optionImage)], { type: 'image/jpeg' }))}
                        alt={`Option ${num}`}
                        className="max-h-32 mt-2"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Explanation */}
          <div>
            <p className="font-semibold mb-2">Explanation:</p>
            <p className="text-muted-foreground">{question.explanation}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
