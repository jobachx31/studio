import Link from 'next/link';
import { Button } from '@/components/ui/button';
import MotiveLogo from './MotiveLogo';

export default function Header() {
  const navItems = [
    { name: 'How it works', href: '#how-it-works' },
    { name: 'Tribes', href: '#tribes' },
    { name: 'Features', href: '#features' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <MotiveLogo />
          </Link>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-foreground/60 transition-colors hover:text-foreground/80"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="ghost">Log In</Button>
          <Button>Sign Up Free</Button>
        </div>
      </div>
    </header>
  );
}
