import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Sparkles, Shield } from 'lucide-react';

export default function HomePage() {
  const [emotionInput, setEmotionInput] = useState('');
  const navigate = useNavigate();

  const handleGetSupport = () => {
    if (emotionInput.trim()) {
      navigate({
        to: '/support-results',
        search: { input: emotionInput },
      });
    }
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-6 relative">
          <div 
            className="absolute inset-0 -z-10 opacity-20 rounded-3xl"
            style={{
              backgroundImage: 'url(/assets/generated/hero-background.dim_1920x1080.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(40px)',
            }}
          />
          
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 mb-4">
            <img 
              src="/assets/generated/wellbeing-icon.dim_128x128.png" 
              alt="Wellbeing" 
              className="w-12 h-12"
            />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
            Welcome to MindCare
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A safe space to understand and nurture your emotional wellbeing
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-primary/20 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <CardHeader>
              <Heart className="w-8 h-8 text-rose-400 mb-2" />
              <CardTitle className="text-lg">Empathetic Support</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Receive compassionate guidance tailored to your emotional state
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <CardHeader>
              <Sparkles className="w-8 h-8 text-amber-400 mb-2" />
              <CardTitle className="text-lg">Personalized Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Get actionable techniques to help you navigate your feelings
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <CardHeader>
              <Shield className="w-8 h-8 text-emerald-400 mb-2" />
              <CardTitle className="text-lg">Safe & Private</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Your emotions and experiences are handled with care and respect
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Main Input Card */}
        <Card className="border-primary/30 shadow-xl bg-card/80 backdrop-blur-sm">
          <CardHeader className="space-y-3">
            <CardTitle className="text-2xl">How are you feeling today?</CardTitle>
            <CardDescription className="text-base">
              Share what's on your mind. Whether you're feeling anxious, stressed, sad, or just need someone to listen—we're here for you.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <label htmlFor="emotion-input" className="text-sm font-medium text-foreground">
                Describe your emotions or situation
              </label>
              <Textarea
                id="emotion-input"
                placeholder="I'm feeling nervous about an upcoming presentation... or I've been feeling overwhelmed lately..."
                value={emotionInput}
                onChange={(e) => setEmotionInput(e.target.value)}
                className="min-h-[160px] text-base resize-none focus-visible:ring-primary/50"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.ctrlKey) {
                    handleGetSupport();
                  }
                }}
              />
              <p className="text-xs text-muted-foreground">
                Press Ctrl+Enter to submit, or click the button below
              </p>
            </div>

            <Button
              onClick={handleGetSupport}
              disabled={!emotionInput.trim()}
              size="lg"
              className="w-full text-lg h-14 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-xl transition-all"
            >
              Get Support
            </Button>
          </CardContent>
        </Card>

        {/* Reassurance Message */}
        <div className="text-center space-y-3 px-6 py-8 rounded-2xl bg-accent/10 border border-accent/20">
          <p className="text-lg text-foreground/90 font-medium">
            Remember: It's completely okay to feel what you're feeling
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Every emotion is valid, and seeking support is a sign of strength. We're here to help you understand and navigate your feelings with compassion and care.
          </p>
        </div>
      </div>
    </main>
  );
}
