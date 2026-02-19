import { useState } from 'react';
import { useCreateTest, useGetAllQuestions } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import QuestionSelector from '../../components/QuestionSelector';

export default function CreateTest() {
  const [name, setName] = useState('');
  const [testType, setTestType] = useState('');
  const [subject, setSubject] = useState('');
  const [testClass, setTestClass] = useState('');
  const [section1Duration, setSection1Duration] = useState('');
  const [marksPerQuestion, setMarksPerQuestion] = useState('');
  const [selectedQuestions, setSelectedQuestions] = useState<bigint[]>([]);
  const [published, setPublished] = useState(false);

  const { data: questions } = useGetAllQuestions(null, null);
  const createTestMutation = useCreateTest();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !testType || !testClass) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (testType === 'fullSyllabus' && selectedQuestions.length !== 150) {
      toast.error('Full syllabus test requires exactly 150 questions (50 Physics + 50 Chemistry + 50 Maths)');
      return;
    }

    try {
      await createTestMutation.mutateAsync({
        name,
        testType,
        subject: testType === 'chapterWise' ? subject : 'Full Syllabus',
        testClass: parseInt(testClass),
        section1Duration: testType === 'fullSyllabus' ? 90 : parseInt(section1Duration),
        section2Duration: testType === 'fullSyllabus' ? 90 : null,
        questionIDs: selectedQuestions,
        marksPerQuestion: testType === 'chapterWise' ? parseInt(marksPerQuestion) : 1
      });

      toast.success('Test created successfully!');
      
      // Reset form
      setName('');
      setTestType('');
      setSubject('');
      setTestClass('');
      setSection1Duration('');
      setMarksPerQuestion('');
      setSelectedQuestions([]);
      setPublished(false);
    } catch (error) {
      toast.error('Failed to create test');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Create Test</h1>
        <p className="text-muted-foreground">Create a new test for students</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Test Details</CardTitle>
          <CardDescription>Configure test settings and select questions</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Test Name *</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Full Syllabus Mock Test 1"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="testType">Test Type *</Label>
                <Select value={testType} onValueChange={setTestType}>
                  <SelectTrigger id="testType">
                    <SelectValue placeholder="Select test type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fullSyllabus">Full Syllabus Mock Test</SelectItem>
                    <SelectItem value="chapterWise">Chapter-Wise Test</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="class">Class *</Label>
                <Select value={testClass} onValueChange={setTestClass}>
                  <SelectTrigger id="class">
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="11">11th Standard</SelectItem>
                    <SelectItem value="12">12th Standard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {testType === 'chapterWise' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Select value={subject} onValueChange={setSubject}>
                    <SelectTrigger id="subject">
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Physics">Physics</SelectItem>
                      <SelectItem value="Chemistry">Chemistry</SelectItem>
                      <SelectItem value="Maths">Mathematics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (minutes) *</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={section1Duration}
                    onChange={(e) => setSection1Duration(e.target.value)}
                    placeholder="e.g., 60"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="marks">Marks per Question *</Label>
                  <Input
                    id="marks"
                    type="number"
                    value={marksPerQuestion}
                    onChange={(e) => setMarksPerQuestion(e.target.value)}
                    placeholder="e.g., 1"
                    required
                  />
                </div>
              </div>
            )}

            {testType === 'fullSyllabus' && (
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Full Syllabus Test Configuration:</strong>
                  <br />
                  • Section 1: 90 minutes (Physics 50Q + Chemistry 50Q, 1 mark each)
                  <br />
                  • Section 2: 90 minutes (Mathematics 50Q, 2 marks each)
                  <br />• Total: 150 questions, 200 marks, 180 minutes
                </p>
              </div>
            )}

            <div className="space-y-2">
              <Label>Select Questions *</Label>
              {questions && (
                <QuestionSelector
                  questions={questions}
                  selectedQuestions={selectedQuestions}
                  onChange={setSelectedQuestions}
                  testType={testType}
                  subject={subject}
                />
              )}
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="published"
                checked={published}
                onCheckedChange={(checked) => setPublished(checked as boolean)}
              />
              <Label htmlFor="published" className="cursor-pointer">
                Publish test immediately (make visible to students)
              </Label>
            </div>

            <Button type="submit" disabled={createTestMutation.isPending} className="w-full">
              {createTestMutation.isPending ? 'Creating...' : 'Create Test'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
