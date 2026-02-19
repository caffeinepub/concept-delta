import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetTestById, useGetAllQuestions, useSubmitTest } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { ChevronLeft, ChevronRight, Flag, Clock } from 'lucide-react';
import { toast } from 'sonner';
import QuestionDisplay from '../components/QuestionDisplay';
import OptionGrid from '../components/OptionGrid';
import TestProgressBar from '../components/TestProgressBar';
import useTestTimer from '../hooks/useTestTimer';
import type { Question } from '../backend';

export default function TestInterface() {
  const { testId } = useParams({ from: '/test/$testId' });
  const navigate = useNavigate();
  const { data: test } = useGetTestById(testId);
  const { data: allQuestions } = useGetAllQuestions(null, null);
  const submitTestMutation = useSubmitTest();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<bigint[]>([]);
  const [markedForReview, setMarkedForReview] = useState<boolean[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [section1StartTime] = useState(Date.now());
  const [section2StartTime, setSection2StartTime] = useState<number | null>(null);

  const { currentSection, remainingTime, totalElapsedTime, isTimeUp } = useTestTimer(
    test?.section1Duration ? Number(test.section1Duration) : 0,
    test?.section2Duration ? Number(test.section2Duration) : null,
    () => {
      if (currentSection === 1 && test?.testType === 'fullSyllabus') {
        setSection2StartTime(Date.now());
        toast.info('Section 1 completed! Moving to Section 2 (Mathematics)');
      } else {
        handleAutoSubmit();
      }
    }
  );

  useEffect(() => {
    if (test && allQuestions) {
      const testQuestions = test.questionIDs
        .map((id) => allQuestions.find((q) => q.id === id))
        .filter((q): q is Question => q !== undefined);
      setQuestions(testQuestions);
      setAnswers(new Array(testQuestions.length).fill(BigInt(0)));
      setMarkedForReview(new Array(testQuestions.length).fill(false));
    }
  }, [test, allQuestions]);

  useEffect(() => {
    if (isTimeUp) {
      handleAutoSubmit();
    }
  }, [isTimeUp]);

  const handleAutoSubmit = useCallback(async () => {
    if (!test || questions.length === 0) return;

    const section1Time = section2StartTime
      ? BigInt(Math.floor((section2StartTime - section1StartTime) / 1000))
      : BigInt(Math.floor((Date.now() - section1StartTime) / 1000));

    const section2Time = section2StartTime
      ? BigInt(Math.floor((Date.now() - section2StartTime) / 1000))
      : null;

    try {
      await submitTestMutation.mutateAsync({
        testId: test.id,
        answers,
        section1Time,
        section2Time,
        markedForReview
      });
      toast.success('Test submitted successfully!');
      navigate({ to: `/result/${testId}` });
    } catch (error) {
      toast.error('Failed to submit test. Please try again.');
    }
  }, [test, questions, answers, markedForReview, section1StartTime, section2StartTime, testId, navigate, submitTestMutation]);

  const handleSubmit = async () => {
    setShowSubmitDialog(false);
    await handleAutoSubmit();
  };

  const handleAnswerSelect = (optionNumber: bigint) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = optionNumber;
    setAnswers(newAnswers);
  };

  const handleMarkForReview = (checked: boolean) => {
    const newMarked = [...markedForReview];
    newMarked[currentQuestionIndex] = checked;
    setMarkedForReview(newMarked);
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!test || questions.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-lg text-muted-foreground">Loading test...</p>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const answeredCount = answers.filter((a) => a > BigInt(0)).length;
  const progressPercentage = (answeredCount / questions.length) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-card border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-foreground">{test.name}</h1>
              <p className="text-sm text-muted-foreground">
                {test.testType === 'fullSyllabus' ? `Section ${currentSection}` : 'Chapter-Wise Test'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant={remainingTime < 300 ? 'destructive' : 'default'} className="text-lg px-4 py-2">
                <Clock className="mr-2 h-4 w-4" />
                {formatTime(remainingTime)}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Progress: {answeredCount} / {questions.length}</span>
              <span>{Math.round(progressPercentage)}%</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 container mx-auto px-4 py-6">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Question Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="text-base px-3 py-1">
                Question {currentQuestionIndex + 1} of {questions.length}
              </Badge>
              <Badge className="bg-[oklch(0.25_0.08_250)]">{currentQuestion.subject}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="mark-review"
                checked={markedForReview[currentQuestionIndex]}
                onCheckedChange={handleMarkForReview}
              />
              <label htmlFor="mark-review" className="text-sm font-medium cursor-pointer">
                <Flag className="inline h-4 w-4 mr-1" />
                Mark for Review
              </label>
            </div>
          </div>

          {/* Question Display */}
          <QuestionDisplay
            questionText={currentQuestion.questionText || null}
            questionImage={currentQuestion.questionImage || null}
          />

          {/* Options Grid */}
          <OptionGrid
            options={[
              { text: currentQuestion.option1Text || null, image: currentQuestion.option1Image || null },
              { text: currentQuestion.option2Text || null, image: currentQuestion.option2Image || null },
              { text: currentQuestion.option3Text || null, image: currentQuestion.option3Image || null },
              { text: currentQuestion.option4Text || null, image: currentQuestion.option4Image || null }
            ]}
            selectedAnswer={answers[currentQuestionIndex]}
            onSelect={handleAnswerSelect}
          />

          {/* Navigation */}
          <div className="flex items-center justify-between pt-6 border-t">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>

            <Button
              variant="outline"
              onClick={() => setShowSubmitDialog(true)}
              className="bg-gradient-to-r from-[oklch(0.25_0.08_250)] to-[oklch(0.35_0.12_250)] text-white hover:opacity-90"
            >
              Submit Test
            </Button>

            <Button
              onClick={handleNext}
              disabled={currentQuestionIndex === questions.length - 1}
            >
              Next
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Question Navigation Grid */}
          <TestProgressBar
            totalQuestions={questions.length}
            currentIndex={currentQuestionIndex}
            answers={answers}
            markedForReview={markedForReview}
            onQuestionClick={setCurrentQuestionIndex}
          />
        </div>
      </div>

      {/* Submit Confirmation Dialog */}
      <AlertDialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Submit Test?</AlertDialogTitle>
            <AlertDialogDescription>
              You have answered {answeredCount} out of {questions.length} questions.
              {answeredCount < questions.length && (
                <span className="block mt-2 text-destructive">
                  {questions.length - answeredCount} questions are unanswered.
                </span>
              )}
              Are you sure you want to submit?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleSubmit}>Submit Test</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
