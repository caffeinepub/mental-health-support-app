import { useEffect } from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Heart, Sparkles, CheckCircle2, Loader2, Quote } from 'lucide-react';
import { useProcessEmotion } from '@/hooks/useQueries';
import type { EmotionType } from '@/backend';

export default function SupportResultsPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { input?: string };
  const emotionInput = search.input || '';
  
  const { mutate: processEmotion, data: response, isPending, isError } = useProcessEmotion();

  useEffect(() => {
    if (!emotionInput) {
      navigate({ to: '/' });
      return;
    }
    processEmotion(emotionInput);
  }, [emotionInput, navigate, processEmotion]);

  const getEmotionBadge = (emotionType: EmotionType): { label: string; color: string } => {
    switch (emotionType) {
      case 'anxiety':
        return { label: 'Anxiety', color: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300' };
      case 'nervousness':
        return { label: 'Nervousness', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' };
      case 'sadness':
        return { label: 'Sadness', color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300' };
      case 'stress':
        return { label: 'Stress', color: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300' };
      case 'neutral':
        return { label: 'Reflection', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300' };
      default:
        return { label: 'Reflection', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300' };
    }
  };

  if (isPending) {
    return (
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-2xl border-primary/30 shadow-xl bg-card/80 backdrop-blur-sm">
          <CardContent className="flex flex-col items-center justify-center py-16 space-y-4">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
            <p className="text-lg text-muted-foreground">Analyzing your emotions with care...</p>
          </CardContent>
        </Card>
      </main>
    );
  }

  if (isError || !response) {
    return (
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-2xl border-destructive/30 shadow-xl bg-card/80 backdrop-blur-sm">
          <CardContent className="flex flex-col items-center justify-center py-16 space-y-4">
            <p className="text-lg text-destructive">We encountered an issue processing your request.</p>
            <Button onClick={() => navigate({ to: '/' })} variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Return Home
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  const emotionBadge = getEmotionBadge(response.emotionType);

  return (
    <main className="flex-1 px-4 py-12">
      <div className="w-full max-w-5xl mx-auto space-y-8">
        {/* Back Button */}
        <Button
          onClick={() => navigate({ to: '/' })}
          variant="ghost"
          className="group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Start Over
        </Button>

        {/* Hero Section with Image */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary/10 via-accent/10 to-background p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <Badge className={`${emotionBadge.color} text-sm px-3 py-1`}>
                {emotionBadge.label}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                We're Here for You
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Thank you for sharing how you're feeling. Let's work through this together.
              </p>
            </div>
            <div className="flex justify-center">
              <img
                src="/assets/generated/meditation-illustration.dim_800x600.png"
                alt="Peaceful meditation"
                className="w-full max-w-md rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* What You Shared */}
        <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Heart className="w-5 h-5 text-rose-400" />
              What You Shared
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base text-muted-foreground italic leading-relaxed">
              "{emotionInput}"
            </p>
          </CardContent>
        </Card>

        {/* Empathetic Response */}
        <Card className="border-primary/30 shadow-lg bg-gradient-to-br from-card to-accent/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Sparkles className="w-6 h-6 text-amber-400" />
              Understanding Your Feelings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg leading-relaxed text-foreground/90">
              {response.soothingMessage}
            </p>
            <div className="p-4 rounded-lg bg-accent/20 border border-accent/30">
              <p className="text-base text-foreground/80 font-medium">
                It's completely okay to feel this way. Your emotions are valid, and acknowledging them is an important step toward wellbeing.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Inspirational Quote Section */}
        <Card className="border-primary/40 shadow-xl bg-gradient-to-br from-primary/5 via-accent/10 to-primary/5 relative overflow-hidden">
          <div className="absolute top-4 left-4 opacity-10">
            <Quote className="w-24 h-24 text-primary" />
          </div>
          <CardContent className="py-10 px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full" />
              </div>
              <blockquote className="text-xl md:text-2xl font-medium leading-relaxed text-foreground/95 italic">
                {response.inspirationalQuote}
              </blockquote>
              <div className="flex justify-center mt-4">
                <div className="w-12 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actionable Steps */}
        {response.personalizedSteps.length > 0 && (
          <Card className="border-primary/30 shadow-lg bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Personalized Steps for You</CardTitle>
              <CardDescription className="text-base">
                Here are some gentle, practical steps tailored to help you with {emotionBadge.label.toLowerCase()}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {response.personalizedSteps.map((step, index) => (
                <div key={index} className="flex gap-4 p-4 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-base leading-relaxed text-foreground/90">
                      {step}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <Separator className="my-8" />

        {/* Encouragement Section */}
        <Card className="border-primary/20 bg-gradient-to-br from-accent/10 to-background">
          <CardContent className="py-8 space-y-4 text-center">
            <h3 className="text-2xl font-semibold">You're Taking Important Steps</h3>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Remember, healing and growth take time. Be patient and kind with yourself. Each small step you take toward understanding and managing your emotions is a victory worth celebrating.
            </p>
            <div className="pt-4">
              <Button
                onClick={() => navigate({ to: '/' })}
                size="lg"
                className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
              >
                Share Another Feeling
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
