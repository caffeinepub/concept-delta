import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetLeaderboard, useGetTestById } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Trophy, Medal, Award, ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function LeaderboardPage() {
  const { testId } = useParams({ from: '/leaderboard/$testId' });
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: leaderboard, isLoading } = useGetLeaderboard(testId);
  const { data: test } = useGetTestById(testId);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}h ${mins}m ${secs}s`;
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate({ to: '/dashboard' })}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-3xl">Top 10 Scorers</CardTitle>
                {test && <p className="text-muted-foreground mt-2">{test.name}</p>}
              </div>
              <Trophy className="h-12 w-12 text-[oklch(0.25_0.08_250)]" />
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-center py-8 text-muted-foreground">Loading leaderboard...</p>
            ) : leaderboard && leaderboard.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-20">Rank</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead className="text-right">Score</TableHead>
                      <TableHead className="text-right">Time Taken</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leaderboard.map((entry) => {
                      const rank = Number(entry.rank);
                      const isTopThree = rank <= 3;
                      
                      return (
                        <TableRow
                          key={rank}
                          className={isTopThree ? 'bg-muted/50' : ''}
                        >
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              {getRankIcon(rank)}
                              <span className={isTopThree ? 'font-bold text-lg' : ''}>
                                #{rank}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className={isTopThree ? 'font-semibold' : ''}>
                            {entry.userName}
                          </TableCell>
                          <TableCell className="text-right">
                            <Badge variant={isTopThree ? 'default' : 'secondary'}>
                              {entry.score.toString()}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">
                            {formatTime(Number(entry.totalTime))}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <p className="text-center py-8 text-muted-foreground">
                No results yet. Be the first to take this test!
              </p>
            )}
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}
