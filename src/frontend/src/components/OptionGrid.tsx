import { Button } from '@/components/ui/button';

interface Option {
  text: string | null;
  image: Uint8Array | null;
}

interface OptionGridProps {
  options: Option[];
  selectedAnswer: bigint;
  onSelect: (optionNumber: bigint) => void;
}

export default function OptionGrid({ options, selectedAnswer, onSelect }: OptionGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {options.map((option, index) => {
        const optionNumber = BigInt(index + 1);
        const isSelected = selectedAnswer === optionNumber;
        const imageUrl = option.image
          ? URL.createObjectURL(new Blob([new Uint8Array(option.image)], { type: 'image/jpeg' }))
          : null;

        return (
          <Button
            key={index}
            variant={isSelected ? 'default' : 'outline'}
            onClick={() => onSelect(optionNumber)}
            className={`h-auto min-h-[120px] p-4 flex flex-col items-center justify-center gap-2 ${
              isSelected ? 'border-2 border-[oklch(0.25_0.08_250)] bg-[oklch(0.25_0.08_250)] text-white' : ''
            }`}
            style={{ minHeight: '15vh' }}
          >
            <span className="font-semibold">Option {index + 1}</span>
            {option.text && <span className="text-center">{option.text}</span>}
            {imageUrl && (
              <img
                src={imageUrl}
                alt={`Option ${index + 1}`}
                className="max-h-24 max-w-full object-contain"
              />
            )}
          </Button>
        );
      })}
    </div>
  );
}
