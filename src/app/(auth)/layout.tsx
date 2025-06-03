
import { NeighborlyLogo } from "@/components/icons/logo";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-gradient-to-br from-background to-primary/20 p-4">
      <header className="absolute top-6 left-6">
        <Link href="/" className="flex items-center space-x-2">
          <NeighborlyLogo className="h-8 w-8 text-primary" />
          <span className="font-bold font-headline text-xl text-primary">
            Neighborly
          </span>
        </Link>
      </header>
      {children}
      <footer className="absolute bottom-6 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Neighborly. Connect. Share. Thrive.
      </footer>
    </div>
  );
}
