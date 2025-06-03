
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-6 sm:py-8">
        {/* You might want a specific Admin sidebar here in the future */}
        {children}
      </main>
      <Footer />
    </div>
  );
}
