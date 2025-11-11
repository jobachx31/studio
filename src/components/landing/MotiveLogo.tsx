import { Target } from 'lucide-react';

export default function MotiveLogo() {
  return (
    <div className="flex items-center gap-2">
      <Target className="h-7 w-7 text-primary" />
      <span className="text-xl font-bold tracking-tight text-foreground">
        Motive
      </span>
    </div>
  );
}
