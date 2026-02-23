import { Outlet } from '@tanstack/react-router';
import { Heart } from 'lucide-react';

export default function Layout() {
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'mindcare-app'
  );

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-accent/5">
      <Outlet />
      
      <footer className="mt-auto py-8 px-4 border-t border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            Built with <Heart className="w-4 h-4 text-rose-400 fill-rose-400" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </p>
          <p className="mt-2 text-xs">© {new Date().getFullYear()} MindCare. Supporting your mental wellbeing journey.</p>
        </div>
      </footer>
    </div>
  );
}
