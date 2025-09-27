
import { NeighborlyLogo } from "@/components/icons/logo";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-secondary/50 p-4">
       <div className="mb-6">
        <Link href="/" className="flex items-center space-x-2">
            <NeighborlyLogo className="h-8 w-8 text-primary" />
            <span className="font-bold font-headline text-2xl text-primary">
                Neighborly
            </span>
        </Link>
      </div>
      {children}
    </div>
  );
}
