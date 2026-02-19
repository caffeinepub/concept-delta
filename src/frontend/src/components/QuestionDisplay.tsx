interface QuestionDisplayProps {
  questionText: string | null;
  questionImage: Uint8Array | null;
}

export default function QuestionDisplay({ questionText, questionImage }: QuestionDisplayProps) {
  const imageUrl = questionImage
    ? URL.createObjectURL(new Blob([new Uint8Array(questionImage)], { type: 'image/jpeg' }))
    : null;

  return (
    <div className="bg-card border rounded-lg p-6" style={{ minHeight: '60vh', maxHeight: '60vh', overflow: 'auto' }}>
      {questionText && (
        <div className="text-lg leading-relaxed mb-4">{questionText}</div>
      )}
      {imageUrl && (
        <div className="flex justify-center">
          <img
            src={imageUrl}
            alt="Question"
            className="max-h-full max-w-full object-contain"
            style={{ maxHeight: '50vh' }}
          />
        </div>
      )}
      {!questionText && !imageUrl && (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          No question content available
        </div>
      )}
    </div>
  );
}
