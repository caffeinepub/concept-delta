import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { Question } from '../backend';

interface QuestionReviewProps {
  questions: Question[];
  userAnswers: bigint[];
}

export default function QuestionReview({ questions, userAnswers }: QuestionReviewProps) {
  const getOptionText = (question: Question, optionNum: bigint): string | null => {
    const num = Number(optionNum);
    switch (num) {
      case 1: return question.option1Text || null;
      case 2: return question.option2Text || null;
      case 3: return question.option3Text || null;
      case 4: return question.option4Text || null;
      default: return null;
    }
  };

  return (
    <Accordion type="single" collapsible className="space-y-2">
      {questions.map((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.correctAnswer;

        return (
          <AccordionItem key={question.id.toString()} value={`question-${index}`} className="border rounded-lg">
            <AccordionTrigger className="px-4 hover:no-underline">
              <div className="flex items-center gap-3 w-full">
                {isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                )}
                <span className="font-medium">Question {index + 1}</span>
                <Badge className="ml-auto">{question.subject}</Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <div className="space-y-4">
                {/* Question */}
                <div>
                  <p className="font-semibold mb-2">Question:</p>
                  {question.questionText && <p>{question.questionText}</p>}
                  {question.questionImage && (
                    <img
                      src={URL.createObjectURL(new Blob([new Uint8Array(question.questionImage)], { type: 'image/jpeg' }))}
                      alt="Question"
                      className="max-h-48 mt-2"
                    />
                  )}
                </div>

                {/* Your Answer */}
                <div>
                  <p className="font-semibold mb-2">Your Answer:</p>
                  <div className={`p-3 rounded-lg ${isCorrect ? 'bg-green-50 dark:bg-green-950' : 'bg-red-50 dark:bg-red-950'}`}>
                    {userAnswer > BigInt(0) ? (
                      <>
                        <p>Option {userAnswer.toString()}</p>
                        {getOptionText(question, userAnswer) && <p>{getOptionText(question, userAnswer)}</p>}
                      </>
                    ) : (
                      <p className="text-muted-foreground">Not answered</p>
                    )}
                  </div>
                </div>

                {/* Correct Answer */}
                {!isCorrect && (
                  <div>
                    <p className="font-semibold mb-2">Correct Answer:</p>
                    <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950">
                      <p>Option {question.correctAnswer.toString()}</p>
                      {getOptionText(question, question.correctAnswer) && (
                        <p>{getOptionText(question, question.correctAnswer)}</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Explanation */}
                <div>
                  <p className="font-semibold mb-2">Explanation:</p>
                  <p className="text-muted-foreground">{question.explanation}</p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
