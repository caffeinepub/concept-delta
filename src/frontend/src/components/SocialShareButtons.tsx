import { Button } from '@/components/ui/button';
import { SiWhatsapp, SiTelegram } from 'react-icons/si';

interface SocialShareButtonsProps {
  score: number;
  maxScore: number;
  testName: string;
}

export default function SocialShareButtons({ score, maxScore, testName }: SocialShareButtonsProps) {
  const message = `I scored ${score}/${maxScore} on ${testName} at Concept Delta! Check it out: https://www.youtube.com/@coep_conceptdelta2031`;
  const encodedMessage = encodeURIComponent(message);

  const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent('https://www.youtube.com/@coep_conceptdelta2031')}&text=${encodedMessage}`;

  return (
    <div className="flex gap-2">
      <Button variant="outline" asChild>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <SiWhatsapp className="mr-2 h-4 w-4" />
          WhatsApp
        </a>
      </Button>
      <Button variant="outline" asChild>
        <a href={telegramUrl} target="_blank" rel="noopener noreferrer">
          <SiTelegram className="mr-2 h-4 w-4" />
          Telegram
        </a>
      </Button>
    </div>
  );
}
