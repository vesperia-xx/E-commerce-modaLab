import { Footer, Sidebar, TopMenu } from "@/components";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col bg-bone">
      <TopMenu />
      <Sidebar />

      <div className="mx-auto w-full max-w-[1400px] flex-1 px-5 sm:px-8">
        {children}
      </div>

      <Footer />
    </main>
  );
}
