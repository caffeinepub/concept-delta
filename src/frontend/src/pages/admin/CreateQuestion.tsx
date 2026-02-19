import { useState } from 'react';
import { useCreateQuestion } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { convertImageToUint8Array } from '../../utils/imageConverter';

export default function CreateQuestion() {
  const [questionText, setQuestionText] = useState('');
  const [questionImage, setQuestionImage] = useState<File | null>(null);
  const [option1Text, setOption1Text] = useState('');
  const [option1Image, setOption1Image] = useState<File | null>(null);
  const [option2Text, setOption2Text] = useState('');
  const [option2Image, setOption2Image] = useState<File | null>(null);
  const [option3Text, setOption3Text] = useState('');
  const [option3Image, setOption3Image] = useState<File | null>(null);
  const [option4Text, setOption4Text] = useState('');
  const [option4Image, setOption4Image] = useState<File | null>(null);
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [explanation, setExplanation] = useState('');
  const [subject, setSubject] = useState('');
  const [questionClass, setQuestionClass] = useState('');

  const createQuestionMutation = useCreateQuestion();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!questionText && !questionImage) {
      toast.error('Please provide either question text or image');
      return;
    }

    if (!correctAnswer || !explanation || !subject || !questionClass) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      const questionImageData = questionImage ? await convertImageToUint8Array(questionImage) : null;
      const option1ImageData = option1Image ? await convertImageToUint8Array(option1Image) : null;
      const option2ImageData = option2Image ? await convertImageToUint8Array(option2Image) : null;
      const option3ImageData = option3Image ? await convertImageToUint8Array(option3Image) : null;
      const option4ImageData = option4Image ? await convertImageToUint8Array(option4Image) : null;

      await createQuestionMutation.mutateAsync({
        questionText: questionText || null,
        questionImage: questionImageData,
        option1Text: option1Text || null,
        option1Image: option1ImageData,
        option2Text: option2Text || null,
        option2Image: option2ImageData,
        option3Text: option3Text || null,
        option3Image: option3ImageData,
        option4Text: option4Text || null,
        option4Image: option4ImageData,
        correctAnswer: parseInt(correctAnswer),
        explanation,
        subject,
        questionClass: parseInt(questionClass)
      });

      toast.success('Question created successfully!');
      
      // Reset form
      setQuestionText('');
      setQuestionImage(null);
      setOption1Text('');
      setOption1Image(null);
      setOption2Text('');
      setOption2Image(null);
      setOption3Text('');
      setOption3Image(null);
      setOption4Text('');
      setOption4Image(null);
      setCorrectAnswer('');
      setExplanation('');
      setSubject('');
      setQuestionClass('');
    } catch (error) {
      toast.error('Failed to create question');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Create Question</h1>
        <p className="text-muted-foreground">Add a new question to the question bank</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Question Details</CardTitle>
          <CardDescription>Fill in the question details. Text and images are optional but at least one must be provided.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Question */}
            <div className="space-y-4 p-4 border rounded-lg">
              <h3 className="font-semibold">Question</h3>
              <div className="space-y-2">
                <Label htmlFor="questionText">Question Text (Optional)</Label>
                <Textarea
                  id="questionText"
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Enter question text..."
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="questionImage">Question Image (Optional)</Label>
                <Input
                  id="questionImage"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setQuestionImage(e.target.files?.[0] || null)}
                />
              </div>
            </div>

            {/* Options */}
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="space-y-4 p-4 border rounded-lg">
                <h3 className="font-semibold">Option {num}</h3>
                <div className="space-y-2">
                  <Label htmlFor={`option${num}Text`}>Option {num} Text (Optional)</Label>
                  <Input
                    id={`option${num}Text`}
                    value={eval(`option${num}Text`)}
                    onChange={(e) => eval(`setOption${num}Text`)(e.target.value)}
                    placeholder={`Enter option ${num} text...`}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`option${num}Image`}>Option {num} Image (Optional)</Label>
                  <Input
                    id={`option${num}Image`}
                    type="file"
                    accept="image/*"
                    onChange={(e) => eval(`setOption${num}Image`)(e.target.files?.[0] || null)}
                  />
                </div>
              </div>
            ))}

            {/* Metadata */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="correctAnswer">Correct Answer *</Label>
                <Select value={correctAnswer} onValueChange={setCorrectAnswer}>
                  <SelectTrigger id="correctAnswer">
                    <SelectValue placeholder="Select correct answer" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Option 1</SelectItem>
                    <SelectItem value="2">Option 2</SelectItem>
                    <SelectItem value="3">Option 3</SelectItem>
                    <SelectItem value="4">Option 4</SelectItem>
                  </SelectContent>
                </Select>
              </div>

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
                <Label htmlFor="class">Class *</Label>
                <Select value={questionClass} onValueChange={setQuestionClass}>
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

            <div className="space-y-2">
              <Label htmlFor="explanation">Explanation *</Label>
              <Textarea
                id="explanation"
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                placeholder="Enter explanation for the correct answer..."
                rows={4}
                required
              />
            </div>

            <Button type="submit" disabled={createQuestionMutation.isPending} className="w-full">
              {createQuestionMutation.isPending ? 'Creating...' : 'Create Question'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
