import { Button } from '@/components/ui/button';

const HeroIllustration = () => (
  <div className="relative">
    <svg viewBox="0 0 600 400" className="w-full h-auto">
      {/* Background shapes */}
      <circle cx="300" cy="200" r="180" fill="url(#grad1)" opacity="0.1" />
      <defs>
        <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" style={{stopColor: 'hsl(var(--primary))', stopOpacity: 1}} />
          <stop offset="100%" style={{stopColor: 'hsl(var(--primary))', stopOpacity: 0}} />
        </radialGradient>
      </defs>
      
      {/* Glowing lines connecting nodes */}
      <line x1="150" y1="150" x2="300" y2="100" stroke="hsl(var(--accent))" strokeWidth="1" opacity="0.5" />
      <line x1="300" y1="100" x2="450" y2="150" stroke="hsl(var(--accent))" strokeWidth="1" opacity="0.5" />
      <line x1="150" y1="150" x2="200" y2="280" stroke="hsl(var(--accent))" strokeWidth="1" opacity="0.5" />
      <line x1="450" y1="150" x2="400" y2="280" stroke="hsl(var(--accent))" strokeWidth="1" opacity="0.5" />
      <line x1="200" y1="280" x2="300" y2="350" stroke="hsl(var(--accent))" strokeWidth="1" opacity="0.5" />
      <line x1="400" y1="280" x2="300" y2="350" stroke="hsl(var(--accent))" strokeWidth="1" opacity="0.5" />
      <line x1="300" y1="100" x2="300" y2="200" stroke="hsl(var(--accent))" strokeWidth="1" opacity="0.5" />

      {/* Nodes representing people/goals */}
      <circle cx="300" cy="100" r="12" fill="hsl(var(--primary))" className="animate-pulse" />
      <circle cx="150" cy="150" r="10" fill="hsl(var(--primary))" className="animate-pulse" style={{animationDelay: '0.2s'}} />
      <circle cx="450" cy="150" r="10" fill="hsl(var(--primary))" className="animate-pulse" style={{animationDelay: '0.3s'}} />
      <circle cx="200" cy="280" r="9" fill="hsl(var(--primary))" className="animate-pulse" style={{animationDelay: '0.1s'}} />
      <circle cx="400" cy="280" r="9" fill="hsl(var(--primary))" className="animate-pulse" style={{animationDelay: '0.4s'}} />
      <circle cx="300" cy="350" r="8" fill="hsl(var(--primary))" className="animate-pulse" style={{animationDelay: '0.5s'}} />
      <circle cx="300" cy="200" r="15" fill="hsl(var(--accent))" className="animate-pulse" style={{animationDelay: '0.2s'}} />
    </svg>
  </div>
);

export default function Hero() {
  return (
    <section className="container grid lg:grid-cols-2 place-items-center py-20 md:py-32 gap-10">
      <div className="text-center lg:text-left space-y-6">
        <main className="text-5xl md:text-6xl font-bold">
          <h1 className="inline">
            <span className="inline bg-gradient-to-r from-primary via-accent to-primary-foreground/80 text-transparent bg-clip-text">
              Do It Together
            </span>
          </h1>
          <h2 className="inline">
            <span className="inline bg-gradient-to-r from-primary/80 via-accent to-foreground text-transparent bg-clip-text">
              {' '}Stay Accountable, Stay Consistent
            </span>
          </h2>
        </main>
        <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
          Join Productivity Tribes, share your progress, and climb the leaderboards. Achieve your goals with a community that cheers you on.
        </p>
        <div className="space-y-4 md:space-y-0 md:space-x-4">
          <Button className="w-full md:w-1/3" size="lg">Join for Free</Button>
          <Button variant="outline" className="w-full md:w-1/3" size="lg">
            Download App
          </Button>
        </div>
      </div>

      <div className="z-10">
        <HeroIllustration />
      </div>
    </section>
  );
}
