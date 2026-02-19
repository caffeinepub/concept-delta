import { useGetSuggestions, useUpdateSuggestionStatus } from '../../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function Suggestions() {
  const { data: suggestions, isLoading } = useGetSuggestions();
  const updateStatusMutation = useUpdateSuggestionStatus();

  const handleStatusChange = async (id: bigint, status: string) => {
    try {
      await updateStatusMutation.mutateAsync({ id, status });
      toast.success('Status updated successfully');
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Suggestions</h1>
        <p className="text-muted-foreground">Review student feedback and suggestions</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Suggestions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Suggestion</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8">
                      Loading suggestions...
                    </TableCell>
                  </TableRow>
                ) : suggestions && suggestions.length > 0 ? (
                  suggestions.map((suggestion) => (
                    <TableRow key={suggestion.id.toString()}>
                      <TableCell>{suggestion.userId.toString().substring(0, 10)}...</TableCell>
                      <TableCell className="max-w-md">{suggestion.text}</TableCell>
                      <TableCell>
                        <Select
                          value={suggestion.status}
                          onValueChange={(status) => handleStatusChange(suggestion.id, status)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Reviewed">Reviewed</SelectItem>
                            <SelectItem value="Implemented">Implemented</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        {new Date(Number(suggestion.submittedAt) / 1000000).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                      No suggestions yet
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
