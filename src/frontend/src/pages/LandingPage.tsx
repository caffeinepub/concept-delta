import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Clock, Trophy, Smartphone, FileText, Youtube } from 'lucide-react';
import { useEffect } from 'react';

export default function LandingPage() {
  const { login, identity, isLoggingIn } = useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity) {
      navigate({ to: '/dashboard' });
    }
  }, [identity, navigate]);

  const features = [
    {
      icon: <CheckCircle2 className="h-8 w-8 text-white" />,
      title: 'Real Exam Simulation',
      description: 'Timed tests with two sections (PCM format)'
    },
    {
      icon: <Trophy className="h-8 w-8 text-white" />,
      title: 'Instant Analytics',
      description: 'See your score, time breakdown, and rank immediately'
    },
    {
      icon: <Clock className="h-8 w-8 text-white" />,
      title: 'Leaderboard',
      description: 'Compare your performance with top scorers'
    },
    {
      icon: <Smartphone className="h-8 w-8 text-white" />,
      title: 'Mobile-Friendly',
      description: 'Practice anytime, anywhere on any device'
    },
    {
      icon: <FileText className="h-8 w-8 text-white" />,
      title: 'PDF Export',
      description: 'Download your results with explanations for offline review'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[oklch(0.25_0.08_250)] via-[oklch(0.30_0.10_250)] to-[oklch(0.35_0.12_250)]">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Logo */}
          <div className="animate-fade-in">
            <img
              src="/assets/generated/delta-logo.dim_200x80.png"
              alt="Concept Delta Logo"
              className="h-20 w-auto mb-4"
            />
          </div>

          {/* Headline */}
          <div className="space-y-4 animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
              Master MHT-CET with Free Mock Tests
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Practice Physics, Chemistry & Maths in Real Exam Conditions – Built by COEPians for COEPians
            </p>
            <p className="text-lg text-white/80">@coep_conceptdelta2031</p>
          </div>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-200">
            <Button
              size="lg"
              onClick={login}
              disabled={isLoggingIn}
              className="bg-white text-[oklch(0.25_0.08_250)] hover:bg-white/90 text-lg px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              {isLoggingIn ? 'Connecting...' : 'Get Started for Free'}
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full shadow-xl"
            >
              <a href="https://youtube.com/@coep_conceptdelta2031" target="_blank" rel="noopener noreferrer">
                <Youtube className="mr-2 h-5 w-5" />
                Subscribe to Our Channel
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
          Why Choose Concept Delta?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-white/20 to-white/10 flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="text-white/80">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* About Section */}
      <div className="container mx-auto px-4 py-16">
        <Card className="bg-white/10 backdrop-blur-sm border-white/20 max-w-4xl mx-auto">
          <CardContent className="p-8 space-y-4">
            <h2 className="text-3xl font-bold text-white">About Concept Delta</h2>
            <p className="text-white/90 text-lg leading-relaxed">
              We are a team of COEP Pune alumni building the best MHT-CET preparation platform for Maharashtra
              students. Our mission is to make quality test practice accessible to every aspirant, regardless of their
              background.
            </p>
            <p className="text-white/70 text-sm italic">
              Disclaimer: Concept Delta is an independent platform and is not officially affiliated with COEP
              Technological University. The use of 'COEPian' refers to our alumni status only.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t border-white/20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/80">
          <div className="text-center md:text-left">
            <p className="font-semibold">Concept Delta © {new Date().getFullYear()}</p>
            <p className="text-sm">By COEPians, For COEPians</p>
          </div>
          <div className="flex gap-6">
            <a
              href="https://youtube.com/@coep_conceptdelta2031"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              YouTube
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Telegram
            </a>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm">
              Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  window.location.hostname
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
