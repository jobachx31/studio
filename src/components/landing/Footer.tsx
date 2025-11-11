import MotiveLogo from './MotiveLogo';

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <MotiveLogo />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built for Ghana, by Ghanaians. © {new Date().getFullYear()} Motive.
          </p>
        </div>
        <div className="flex gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">About</a>
            <a href="#" className="hover:text-foreground">Contact</a>
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
        </div>
      </div>
    </footer>
  );
}
