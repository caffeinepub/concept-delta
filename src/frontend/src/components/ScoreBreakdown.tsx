import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { Question } from '../backend';

interface ScoreBreakdownProps {
  testType: string;
  questions: Question[];
  answers: bigint[];
}

export default function ScoreBreakdown({ testType, questions, answers }: ScoreBreakdownProps) {
  if (testType !== 'fullSyllabus') return null;

  const physicsQuestions = questions.filter((q) => q.subject === 'Physics');
  const chemistryQuestions = questions.filter((q) => q.subject === 'Chemistry');
  const mathsQuestions = questions.filter((q) => q.subject === 'Maths');

  const calculateScore = (subjectQuestions: Question[], marksPerQuestion: number) => {
    let score = 0;
    subjectQuestions.forEach((q) => {
      const qIndex = questions.findIndex((question) => question.id === q.id);
      if (qIndex !== -1 && answers[qIndex] === q.correctAnswer) {
        score += marksPerQuestion;
      }
    });
    return score;
  };

  const physicsScore = calculateScore(physicsQuestions, 1);
  const chemistryScore = calculateScore(chemistryQuestions, 1);
  const mathsScore = calculateScore(mathsQuestions, 2);

  const subjects = [
    { name: 'Physics', score: physicsScore, max: 50, color: 'bg-blue-500' },
    { name: 'Chemistry', score: chemistryScore, max: 50, color: 'bg-green-500' },
    { name: 'Mathematics', score: mathsScore, max: 100, color: 'bg-purple-500' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {subjects.map((subject) => (
        <Card key={subject.name}>
          <CardContent className="pt-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">{subject.name}</h3>
                <span className="text-2xl font-bold">
                  {subject.score}/{subject.max}
                </span>
              </div>
              <Progress value={(subject.score / subject.max) * 100} className="h-2" />
              <p className="text-sm text-muted-foreground">
                {Math.round((subject.score / subject.max) * 100)}% correct
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
