import { Button } from '@/components/ui/button';

export default function Cta() {
  return (
    <section className="relative overflow-hidden py-24 my-24 sm:py-32">
        <div className="absolute inset-0 bg-primary/10"></div>
        <div className="container relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-bold">
                Join The Movement
            </h2>
            <p className="mt-4 mb-8 text-xl text-muted-foreground">
                Start your journey towards consistent productivity today. Your tribe is waiting.
            </p>
            <Button size="lg">Start Your First Tribe</Button>
        </div>
    </section>
  );
}
