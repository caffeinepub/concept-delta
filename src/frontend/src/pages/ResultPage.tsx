import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetTestById, useGetAllQuestions, useGetUser } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Clock, CheckCircle2, XCircle, Circle, Download, Share2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScoreBreakdown from '../components/ScoreBreakdown';
import QuestionReview from '../components/QuestionReview';
import SocialShareButtons from '../components/SocialShareButtons';
import SubscriptionGateModal from '../components/SubscriptionGateModal';
import { useState, useEffect } from 'react';
import type { Question } from '../backend';

export default function ResultPage() {
  const { testId } = useParams({ from: '/result/$testId' });
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: user } = useGetUser();
  const { data: test } = useGetTestById(testId);
  const { data: allQuestions } = useGetAllQuestions(null, null);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

  // Note: Backend getResult is not fully implemented, so we'll calculate results client-side
  // This is a temporary solution until backend is updated
  const [resultData, setResultData] = useState<{
    score: number;
    totalTime: number;
    answers: bigint[];
    questions: Question[];
  } | null>(null);

  useEffect(() => {
    // Check if user needs to see subscription modal
    if (user && !user.subscriptionVerified) {
      setShowSubscriptionModal(true);
    }
  }, [user]);

  useEffect(() => {
    // Load result from localStorage (stored during test submission)
    const storedResult = localStorage.getItem(`result_${testId}`);
    if (storedResult && test && allQuestions) {
      const parsed = JSON.parse(storedResult);
      const testQuestions = test.questionIDs
        .map((id) => allQuestions.find((q) => q.id === id))
        .filter((q): q is Question => q !== undefined);
      
      setResultData({
        score: parsed.score,
        totalTime: parsed.totalTime,
        answers: parsed.answers.map((a: string) => BigInt(a)),
        questions: testQuestions
      });
    }
  }, [testId, test, allQuestions]);

  if (!test || !resultData) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">Loading results...</p>
        </div>
      </div>
    );
  }

  const { score, totalTime, answers, questions } = resultData;
  const correctCount = answers.filter((ans, idx) => ans === questions[idx].correctAnswer).length;
  const incorrectCount = answers.filter((ans, idx) => ans !== questions[idx].correctAnswer && ans > BigInt(0)).length;
  const unansweredCount = answers.filter((ans) => ans === BigInt(0)).length;
  const maxScore = test.testType === 'fullSyllabus' ? 200 : questions.length * Number(test.marksPerQuestion);
  const percentage = Math.round((score / maxScore) * 100);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}h ${mins}m ${secs}s`;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Score Card */}
        <Card className="mb-8 border-2 border-primary/20 shadow-lg">
          <CardHeader className="text-center pb-4">
            <div className="flex justify-center mb-4">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-[oklch(0.25_0.08_250)] to-[oklch(0.35_0.12_250)] flex items-center justify-center">
                <Trophy className="h-12 w-12 text-white" />
              </div>
            </div>
            <CardTitle className="text-4xl font-bold">
              Your Score: {score}/{maxScore} 🎉
            </CardTitle>
            <p className="text-2xl text-muted-foreground mt-2">{percentage}%</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center p-4 bg-muted rounded-lg">
                <Clock className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Time Taken</p>
                <p className="text-lg font-semibold">{formatTime(totalTime)}</p>
              </div>
              <div className="text-center p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                <CheckCircle2 className="h-6 w-6 mx-auto mb-2 text-green-600" />
                <p className="text-sm text-muted-foreground">Correct</p>
                <p className="text-lg font-semibold text-green-600">{correctCount}</p>
              </div>
              <div className="text-center p-4 bg-red-50 dark:bg-red-950 rounded-lg">
                <XCircle className="h-6 w-6 mx-auto mb-2 text-red-600" />
                <p className="text-sm text-muted-foreground">Incorrect</p>
                <p className="text-lg font-semibold text-red-600">{incorrectCount}</p>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <Circle className="h-6 w-6 mx-auto mb-2 text-gray-600" />
                <p className="text-sm text-muted-foreground">Unanswered</p>
                <p className="text-lg font-semibold text-gray-600">{unansweredCount}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                onClick={() => navigate({ to: `/leaderboard/${testId}` })}
                className="bg-gradient-to-r from-[oklch(0.25_0.08_250)] to-[oklch(0.35_0.12_250)]"
              >
                <Trophy className="mr-2 h-4 w-4" />
                View Leaderboard
              </Button>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
              <SocialShareButtons score={score} maxScore={maxScore} testName={test.name} />
            </div>
          </CardContent>
        </Card>

        {/* Score Breakdown */}
        {test.testType === 'fullSyllabus' && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Score Breakdown</h2>
            <ScoreBreakdown
              testType={test.testType}
              questions={questions}
              answers={answers}
            />
          </div>
        )}

        {/* Question Review */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Question-wise Review</h2>
          <QuestionReview
            questions={questions}
            userAnswers={answers}
          />
        </div>
      </main>

      <Footer />

      {/* Subscription Gate Modal */}
      {showSubscriptionModal && (
        <SubscriptionGateModal
          isOpen={showSubscriptionModal}
          onClose={() => setShowSubscriptionModal(false)}
        />
      )}
    </div>
  );
}
