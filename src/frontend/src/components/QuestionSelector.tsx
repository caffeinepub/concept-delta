import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import type { Question } from '../backend';

interface QuestionSelectorProps {
  questions: Question[];
  selectedQuestions: bigint[];
  onChange: (selected: bigint[]) => void;
  testType: string;
  subject: string;
}

export default function QuestionSelector({
  questions,
  selectedQuestions,
  onChange,
  testType,
  subject
}: QuestionSelectorProps) {
  const handleToggle = (questionId: bigint) => {
    const isSelected = selectedQuestions.some((id) => id === questionId);
    if (isSelected) {
      onChange(selectedQuestions.filter((id) => id !== questionId));
    } else {
      onChange([...selectedQuestions, questionId]);
    }
  };

  const filteredQuestions = testType === 'chapterWise' && subject
    ? questions.filter((q) => q.subject === subject)
    : questions;

  if (testType === 'fullSyllabus') {
    const physicsQuestions = questions.filter((q) => q.subject === 'Physics');
    const chemistryQuestions = questions.filter((q) => q.subject === 'Chemistry');
    const mathsQuestions = questions.filter((q) => q.subject === 'Maths');

    const physicsSelected = selectedQuestions.filter((id) =>
      physicsQuestions.some((q) => q.id === id)
    ).length;
    const chemistrySelected = selectedQuestions.filter((id) =>
      chemistryQuestions.some((q) => q.id === id)
    ).length;
    const mathsSelected = selectedQuestions.filter((id) =>
      mathsQuestions.some((q) => q.id === id)
    ).length;

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-4 mb-4">
          <Card>
            <CardContent className="pt-4">
              <p className="text-sm font-semibold">Physics</p>
              <p className="text-2xl font-bold">{physicsSelected}/50</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <p className="text-sm font-semibold">Chemistry</p>
              <p className="text-2xl font-bold">{chemistrySelected}/50</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <p className="text-sm font-semibold">Mathematics</p>
              <p className="text-2xl font-bold">{mathsSelected}/50</p>
            </CardContent>
          </Card>
        </div>

        {['Physics', 'Chemistry', 'Maths'].map((subj) => {
          const subjectQuestions = questions.filter((q) => q.subject === subj);
          return (
            <div key={subj} className="border rounded-lg p-4">
              <h3 className="font-semibold mb-3">{subj} Questions</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {subjectQuestions.map((question) => (
                  <div key={question.id.toString()} className="flex items-center gap-2">
                    <Checkbox
                      id={`q-${question.id.toString()}`}
                      checked={selectedQuestions.some((id) => id === question.id)}
                      onCheckedChange={() => handleToggle(question.id)}
                    />
                    <Label htmlFor={`q-${question.id.toString()}`} className="flex-1 cursor-pointer">
                      <span className="text-sm">
                        {question.questionText?.substring(0, 60) || 'Image-based question'}
                        {question.questionText && question.questionText.length > 60 ? '...' : ''}
                      </span>
                    </Label>
                    <Badge variant="outline">Class {question.questionClass.toString()}</Badge>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="border rounded-lg p-4 max-h-96 overflow-y-auto">
      <div className="space-y-2">
        {filteredQuestions.map((question) => (
          <div key={question.id.toString()} className="flex items-center gap-2">
            <Checkbox
              id={`q-${question.id.toString()}`}
              checked={selectedQuestions.some((id) => id === question.id)}
              onCheckedChange={() => handleToggle(question.id)}
            />
            <Label htmlFor={`q-${question.id.toString()}`} className="flex-1 cursor-pointer">
              <span className="text-sm">
                {question.questionText?.substring(0, 80) || 'Image-based question'}
                {question.questionText && question.questionText.length > 80 ? '...' : ''}
              </span>
            </Label>
            <Badge>{question.subject}</Badge>
            <Badge variant="outline">Class {question.questionClass.toString()}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
