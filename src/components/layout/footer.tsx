export function Footer() {
  return (
    <footer className="border-t border-border/40 py-6 md:py-8">
      <div className="container flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          &copy; {new Date().getFullYear()} Neighborly. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          {/* Add any footer links here if needed, e.g., Privacy Policy, Terms of Service */}
          {/* <Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-foreground">Terms of Service</Link> */}
        </div>
      </div>
    </footer>
  );
}
