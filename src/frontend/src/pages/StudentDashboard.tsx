import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetUser, useGetAvailableTests } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, BookOpen, GraduationCap } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SuggestionForm from '../components/SuggestionForm';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { useEffect } from 'react';

export default function StudentDashboard() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: user, isLoading: userLoading } = useGetUser();
  const { data: tests, isLoading: testsLoading } = useGetAvailableTests(user ? Number(user.userClass) : undefined);

  useEffect(() => {
    if (!identity) {
      navigate({ to: '/' });
    }
  }, [identity, navigate]);

  if (userLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <LoadingSkeleton variant="card" />
        </div>
      </div>
    );
  }

  if (!user) {
    navigate({ to: '/register' });
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Welcome back, {user.name}! 🎯
          </h1>
          <p className="text-muted-foreground">
            Class {user.userClass} • Ready to practice for MHT-CET?
          </p>
        </div>

        {/* Available Tests */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Available Tests</h2>

          {testsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <LoadingSkeleton key={i} variant="card" />
              ))}
            </div>
          ) : tests && tests.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tests.map((test) => (
                <Card
                  key={test.id.toString()}
                  className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant={test.testType === 'fullSyllabus' ? 'default' : 'secondary'}>
                        {test.testType === 'fullSyllabus' ? 'Full Syllabus' : 'Chapter-Wise'}
                      </Badge>
                      <Badge variant="outline">Class {test.testClass.toString()}</Badge>
                    </div>
                    <CardTitle className="text-xl">{test.name}</CardTitle>
                    <CardDescription>{test.subject}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>
                          {test.testType === 'fullSyllabus'
                            ? '180 min'
                            : `${test.section1Duration.toString()} min`}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{test.questionIDs.length} Questions</span>
                      </div>
                    </div>

                    <Button
                      className="w-full bg-gradient-to-r from-[oklch(0.25_0.08_250)] to-[oklch(0.35_0.12_250)] hover:opacity-90"
                      onClick={() => navigate({ to: `/test/${test.id.toString()}` })}
                    >
                      <GraduationCap className="mr-2 h-4 w-4" />
                      Take Test Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg text-muted-foreground">No tests available yet. Check back soon for new mock tests!</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Suggestion Form */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-6">Share Your Suggestions</h2>
          <SuggestionForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}
